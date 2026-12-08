import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Send,
  Shield,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/nileHorizonData';
import {
  auth,
  checkIsAdmin,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  REVIEW_LIMITS,
} from '../lib/firebase';

export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface ClientReviewDoc {
  id: string;
  rating: number;
  reviewerName: string;
  organisation: string;
  projectRef: string;
  comment: string;
  status: ReviewStatus;
  consentToPublish: boolean;
  authorUid: string;
  createdAtMs: number;
  dateLabel: string;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Satisfactory',
  4: 'Very Good',
  5: 'Excellent',
};

const fieldBoxBase =
  'w-full rounded-lg bg-[#0d1d33] border px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400/60 focus:outline-none focus:border-asher-gold focus:ring-1 focus:ring-asher-gold/40 transition-colors';

function parseTimestampMs(raw: unknown): number {
  if (raw && typeof raw === 'object' && 'toMillis' in raw) {
    return (raw as Timestamp).toMillis();
  }
  return Date.now();
}

function formatDateLabel(ms: number): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

function mapSnapshotDoc(id: string, data: Record<string, unknown>): ClientReviewDoc {
  const createdAtMs = parseTimestampMs(data.createdAt);
  return {
    id,
    rating: Number(data.rating) || 5,
    reviewerName: String(data.reviewerName || ''),
    organisation: String(data.organisation || ''),
    projectRef: String(data.projectRef || ''),
    comment: String(data.comment || ''),
    status: (data.status as ReviewStatus) || 'pending',
    consentToPublish: Boolean(data.consentToPublish),
    authorUid: String(data.authorUid || ''),
    createdAtMs,
    dateLabel: formatDateLabel(createdAtMs),
  };
}

function getFriendlyError(err: unknown, fallback: string): string {
  if (err instanceof Error) {
    if (err.message.includes('popup-closed-by-user')) {
      return 'Sign-in was cancelled. Click the button again whenever you are ready.';
    }
    if (err.message.includes('Quota exceeded')) {
      return 'Database daily quota reached. Please try again tomorrow.';
    }
    if (err.message.includes('insufficient permissions') || err.message.includes('PERMISSION_DENIED')) {
      return 'Permission denied. Make sure you are signed in with a verified Google account.';
    }
  }
  return fallback;
}

interface ClientReviewsSectionProps {
  adminMode?: boolean;
  onExitAdmin?: () => void;
}

export function ClientReviewsSection({
  adminMode = false,
  onExitAdmin,
}: ClientReviewsSectionProps = {}) {
  // Auth state
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  // Public approved reviews
  const [approvedReviews, setApprovedReviews] = useState<ClientReviewDoc[]>([]);
  const [loadingApproved, setLoadingApproved] = useState(true);

  // Current user's own submissions (pending/approved/rejected)
  const [myReviews, setMyReviews] = useState<ClientReviewDoc[]>([]);

  // Admin moderation state
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<ReviewStatus>('pending');
  const [allReviews, setAllReviews] = useState<ClientReviewDoc[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const [moderatingId, setModeratingId] = useState<string | null>(null);
  const [privateEmails, setPrivateEmails] = useState<Record<string, string | null>>({});

  // Review form state
  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewerName, setReviewerName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [projectRef, setProjectRef] = useState('');
  const [verificationEmail, setVerificationEmail] = useState('');
  const [comment, setComment] = useState('');
  const [consentToPublish, setConsentToPublish] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminStatus = await checkIsAdmin(nextUser);
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
        setAdminOpen(false);
        setMyReviews([]);
        setAllReviews([]);
        setPrivateEmails({});
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (adminMode && isAdmin) {
      setAdminOpen(true);
    }
  }, [adminMode, isAdmin]);

  // Load publicly approved reviews (one-time bounded query — quota friendly)
  const loadApprovedReviews = useCallback(async () => {
    setLoadingApproved(true);
    try {
      const q = query(
        collection(db, 'reviews'),
        where('status', '==', 'approved'),
        limit(30)
      );
      const snap = await getDocs(q);
      const items = snap.docs
        .map((d) => mapSnapshotDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      setApprovedReviews(items);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      } catch {
        // Logged structured Firestore error; keep UI graceful
      }
    } finally {
      setLoadingApproved(false);
    }
  }, []);

  useEffect(() => {
    void loadApprovedReviews();
  }, [loadApprovedReviews]);

  // Load the signed-in user's own reviews (including pending ones so they can track/retract)
  const loadMyReviews = useCallback(async (uid: string) => {
    try {
      const q = query(
        collection(db, 'reviews'),
        where('authorUid', '==', uid),
        limit(10)
      );
      const snap = await getDocs(q);
      const items = snap.docs
        .map((d) => mapSnapshotDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      setMyReviews(items);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      } catch {
        // Structured log captured
      }
    }
  }, []);

  useEffect(() => {
    if (authReady && user?.uid && user.emailVerified) {
      void loadMyReviews(user.uid);
    }
  }, [authReady, user?.uid, user?.emailVerified, loadMyReviews]);

  // Load full moderation queue for verified admins only
  const loadAdminQueue = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingAdmin(true);
    try {
      const q = query(collection(db, 'reviews'), limit(50));
      const snap = await getDocs(q);
      const items = snap.docs
        .map((d) => mapSnapshotDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      setAllReviews(items);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      } catch (wrapped) {
        setErrorMsg(getFriendlyError(wrapped, 'Unable to load moderation queue.'));
      }
    } finally {
      setLoadingAdmin(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin && adminOpen) {
      void loadAdminQueue();
    }
  }, [isAdmin, adminOpen, loadAdminQueue]);

  const handleGoogleSignIn = useCallback(async (openAdminIfEligible = false) => {
    setErrorMsg(null);
    setAuthBusy(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (openAdminIfEligible && cred.user) {
        const eligible = await checkIsAdmin(cred.user);
        setIsAdmin(eligible);
        if (eligible) {
          setAdminOpen(true);
        } else {
          setErrorMsg('Admin moderation is restricted to authorised Nile Horizon accounts.');
        }
      }
    } catch (err) {
      setErrorMsg(getFriendlyError(err, 'Unable to complete Google sign-in. Please try again.'));
    } finally {
      setAuthBusy(false);
    }
  }, []);

  // Listen for discreet footer "Admin Sign In" trigger
  useEffect(() => {
    const onAdminTrigger = () => {
      document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (isAdmin) {
        setAdminOpen(true);
        return;
      }
      if (!auth.currentUser) {
        void handleGoogleSignIn(true);
        return;
      }
      void checkIsAdmin(auth.currentUser).then((eligible) => {
        setIsAdmin(eligible);
        if (eligible) {
          setAdminOpen(true);
        } else {
          setErrorMsg('Admin moderation is restricted to authorised Nile Horizon accounts.');
        }
      });
    };
    window.addEventListener('nh-admin-review-signin', onAdminTrigger);
    return () => window.removeEventListener('nh-admin-review-signin', onAdminTrigger);
  }, [isAdmin, handleGoogleSignIn]);

  const handleSignOut = async () => {
    setErrorMsg(null);
    await signOut(auth);
  };

  const handleStarSelect = (value: number) => {
    setRating(value);
    setSubmitted(false);
    setErrorMsg(null);
    if (!formOpen) setFormOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (!user || !user.emailVerified) {
      setErrorMsg('Please sign in with a verified Google account to submit a review.');
      return;
    }

    const intRating = Math.trunc(rating);
    if (intRating < REVIEW_LIMITS.ratingMin || intRating > REVIEW_LIMITS.ratingMax) {
      setErrorMsg('Please select a star rating from 1 to 5.');
      return;
    }

    const cleanName = reviewerName.trim().slice(0, REVIEW_LIMITS.reviewerNameMax);
    if (cleanName.length < REVIEW_LIMITS.reviewerNameMin) {
      setErrorMsg(
        `Please enter your name or initials (${REVIEW_LIMITS.reviewerNameMin}–${REVIEW_LIMITS.reviewerNameMax} characters).`
      );
      return;
    }

    const cleanOrg = organisation.trim().slice(0, REVIEW_LIMITS.organisationMax);
    const cleanProject = projectRef.trim().slice(0, REVIEW_LIMITS.projectRefMax);
    const cleanComment = comment.trim().slice(0, REVIEW_LIMITS.commentMax);
    if (cleanComment.length < REVIEW_LIMITS.commentMin) {
      setErrorMsg(
        `Please write feedback between ${REVIEW_LIMITS.commentMin} and ${REVIEW_LIMITS.commentMax} characters.`
      );
      return;
    }

    const cleanEmail = verificationEmail.trim().slice(0, REVIEW_LIMITS.emailMax);
    if (
      cleanEmail &&
      (cleanEmail.length < REVIEW_LIMITS.emailMin || !REVIEW_LIMITS.emailPattern.test(cleanEmail))
    ) {
      setErrorMsg('Please enter a valid verification email or leave that field blank.');
      return;
    }

    setSubmitting(true);
    const newReviewRef = doc(collection(db, 'reviews'));
    try {
      const batch = writeBatch(db);
      const nowServer = serverTimestamp();

      // 1. Public-safe review document (ZERO PII — always starts as 'pending')
      batch.set(newReviewRef, {
        rating: intRating,
        reviewerName: cleanName,
        organisation: cleanOrg,
        projectRef: cleanProject,
        comment: cleanComment,
        status: 'pending',
        consentToPublish: Boolean(consentToPublish),
        authorUid: user.uid,
        createdAt: nowServer,
        updatedAt: nowServer,
      });

      // 2. Strictly isolated private verification email (optional — readable only by author or admin)
      if (cleanEmail) {
        const privateRef = doc(db, 'reviews', newReviewRef.id, 'private', 'contact');
        batch.set(privateRef, {
          authorUid: user.uid,
          verificationEmail: cleanEmail,
          createdAt: nowServer,
        });
      }

      await batch.commit();

      setSubmitted(true);
      setRating(0);
      setHoverRating(0);
      setReviewerName('');
      setOrganisation('');
      setProjectRef('');
      setVerificationEmail('');
      setComment('');
      setConsentToPublish(true);

      await loadMyReviews(user.uid);
      if (isAdmin && adminOpen) {
        await loadAdminQueue();
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `reviews/${newReviewRef.id}`);
      } catch (wrapped) {
        setErrorMsg(getFriendlyError(wrapped, 'Unable to submit your review right now.'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleModerate = async (reviewId: string, nextStatus: ReviewStatus) => {
    if (!isAdmin) return;
    setModeratingId(reviewId);
    setErrorMsg(null);
    const path = `reviews/${reviewId}`;
    try {
      await updateDoc(doc(db, 'reviews', reviewId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      await Promise.all([loadAdminQueue(), loadApprovedReviews()]);
      if (user?.uid) await loadMyReviews(user.uid);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        setErrorMsg(getFriendlyError(wrapped, 'Could not update review status.'));
      }
    } finally {
      setModeratingId(null);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!user) return;
    setModeratingId(reviewId);
    setErrorMsg(null);
    const path = `reviews/${reviewId}`;
    try {
      // Remove optional private contact doc first (if it exists)
      try {
        await deleteDoc(doc(db, 'reviews', reviewId, 'private', 'contact'));
      } catch {
        // Safe to ignore when no private email doc exists
      }
      await deleteDoc(doc(db, 'reviews', reviewId));
      await loadApprovedReviews();
      await loadMyReviews(user.uid);
      if (isAdmin && adminOpen) {
        await loadAdminQueue();
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch (wrapped) {
        setErrorMsg(getFriendlyError(wrapped, 'Could not delete review.'));
      }
    } finally {
      setModeratingId(null);
    }
  };

  const handleRevealPrivateEmail = async (reviewId: string) => {
    if (!isAdmin) return;
    const path = `reviews/${reviewId}/private/contact`;
    try {
      const snap = await getDoc(doc(db, 'reviews', reviewId, 'private', 'contact'));
      setPrivateEmails((prev) => ({
        ...prev,
        [reviewId]: snap.exists() ? String(snap.data()?.verificationEmail || '') : null,
      }));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.GET, path);
      } catch {
        setPrivateEmails((prev) => ({ ...prev, [reviewId]: null }));
      }
    }
  };

  const activeStars = hoverRating || rating;
  const averageRating =
    approvedReviews.length > 0
      ? (
          approvedReviews.reduce((sum, r) => sum + r.rating, 0) /
          approvedReviews.length
        ).toFixed(1)
      : null;

  const pendingCount = allReviews.filter((r) => r.status === 'pending').length;
  const approvedCount = allReviews.filter((r) => r.status === 'approved').length;
  const rejectedCount = allReviews.filter((r) => r.status === 'rejected').length;
  const filteredAdminReviews = allReviews.filter((r) => r.status === adminTab);

  const pendingOwnReviews = myReviews.filter((r) => r.status !== 'approved');

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-asher-navy border-b border-white/10 py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        {adminMode && (
          <div className="mb-4 rounded-xl bg-[#0a1626] border border-asher-gold/50 px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs">
              <Lock className="h-4 w-4 text-asher-gold shrink-0" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider text-asher-gold font-bold">
                Private Admin Route (/admin)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {!isAdmin ? (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => void handleGoogleSignIn(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
                >
                  {authBusy ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Sign In with Google</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setAdminOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-asher-gold/15 border border-asher-gold/45 text-asher-gold font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{adminOpen ? 'Hide Queue' : 'Open Queue'}</span>
                </button>
              )}
              {onExitAdmin && (
                <button
                  type="button"
                  onClick={onExitAdmin}
                  className="px-3 py-1.5 rounded-md border border-white/15 text-[11px] font-mono uppercase tracking-wider text-slate-300 hover:text-white cursor-pointer"
                >
                  Exit /admin
                </button>
              )}
            </div>
          </div>
        )}
        <div className="rounded-2xl bg-asher-card/85 border border-asher-gold/25 shadow-[0_20px_48px_rgba(3,10,20,0.45)] p-5 sm:p-8 lg:p-9">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-asher-gold uppercase mb-2">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Verified Client Feedback</span>
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance"
              >
                Rate &amp; Review{' '}
                <span className="text-asher-gold">Our Engineering Work</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed">
                Worked with Nile Horizon on a construction, electromechanical, or supply programme?
                Rate your experience. For everyone&rsquo;s privacy and safety, reviewers sign in
                with a verified Google account and every submission is moderated before publication.
              </p>
            </div>

            {/* Interactive 5-Star Quick Picker */}
            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2.5 bg-asher-navy-deep/75 border border-white/10 rounded-xl px-5 py-4">
              {averageRating ? (
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-extrabold text-asher-gold tabular-nums">
                    {averageRating}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                    / 5.0 ({approvedReviews.length} verified)
                  </span>
                </div>
              ) : (
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-slate-300">
                  Tap a star to rate (1–5)
                </span>
              )}

              <div
                role="radiogroup"
                aria-label="Select star rating from 1 to 5"
                className="flex items-center gap-1.5"
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const filled = starValue <= activeStars;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      role="radio"
                      aria-checked={rating === starValue}
                      aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'} — ${RATING_LABELS[starValue]}`}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onClick={() => handleStarSelect(starValue)}
                      className="p-1 rounded-md transition-transform duration-150 hover:scale-110 cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-gold"
                    >
                      <Star
                        className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors ${
                          filled
                            ? 'text-asher-gold fill-asher-gold'
                            : 'text-slate-500 hover:text-asher-gold/70'
                        }`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between w-full gap-3 pt-0.5">
                <span className="text-xs font-medium text-asher-gold min-h-[1rem]">
                  {activeStars
                    ? `${activeStars}/5 · ${RATING_LABELS[activeStars]}`
                    : 'Moderated 1–5 rating scale'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setFormOpen((prev) => !prev);
                    setSubmitted(false);
                    setErrorMsg(null);
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-white hover:text-asher-gold underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  {formOpen ? 'Hide Form' : 'Write a Review'}
                </button>
              </div>
            </div>
          </div>

          {/* Approved Public Reviews Grid */}
          {loadingApproved ? (
            <div className="mt-7 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-asher-gold" aria-hidden="true" />
              <span>Loading verified reviews...</span>
            </div>
          ) : approvedReviews.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {approvedReviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl bg-asher-navy-deep/80 border border-white/10 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-4 w-4 ${
                              s <= review.rating
                                ? 'text-asher-gold fill-asher-gold'
                                : 'text-slate-600'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                        Verified
                      </span>
                    </div>
                    <p className="text-sm text-slate-100 leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/8 text-xs flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-display font-bold text-white truncate">
                        {review.reviewerName}
                      </div>
                      {review.organisation && (
                        <div className="text-asher-gold/90 mt-0.5 truncate">
                          {review.organisation}
                        </div>
                      )}
                      <div className="text-slate-400 font-mono text-[10.5px] mt-1">
                        {[review.projectRef, review.dateLabel].filter(Boolean).join(' · ')}
                      </div>
                    </div>
                    {user?.uid === review.authorUid && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteReview(review.id)}
                        disabled={moderatingId === review.id}
                        aria-label="Delete your review"
                        className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          {/* Signed-in user's own pending/rejected submissions (private to them only) */}
          {pendingOwnReviews.length > 0 && (
            <div className="mt-6 rounded-xl bg-asher-navy-deep/65 border border-asher-gold/25 p-4 space-y-2.5">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-asher-gold">
                Your Submitted Reviews (Visible Only to You &amp; Admin)
              </p>
              {pendingOwnReviews.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-[#0d1d33] border border-white/8 px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-asher-gold">{item.rating}/5 ★</span>
                      <span className="text-white font-semibold truncate">{item.reviewerName}</span>
                      <span
                        className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded-sm border ${
                          item.status === 'pending'
                            ? 'text-amber-300 border-amber-400/35 bg-amber-500/10'
                            : 'text-rose-300 border-rose-400/35 bg-rose-500/10'
                        }`}
                      >
                        {item.status === 'pending' ? 'Pending Verification' : 'Not Published'}
                      </span>
                    </div>
                    <p className="text-slate-300 line-clamp-2">{item.comment}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteReview(item.id)}
                    disabled={moderatingId === item.id}
                    className="self-start sm:self-center inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-white/15 text-[11px] font-semibold text-slate-300 hover:text-rose-300 hover:border-rose-400/40 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    <span>Withdraw</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Success Notice */}
          {submitted && (
            <div
              role="status"
              className="mt-7 rounded-xl border border-emerald-400/35 bg-emerald-950/35 p-5 flex items-start gap-3"
            >
              <CheckCircle2
                className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm text-slate-100 space-y-1">
                <p className="font-display font-bold text-white">
                  Thank you — your review is saved and pending verification.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Only you and the Nile Horizon administrator can see it until approved. You can
                  withdraw your review anytime above.
                </p>
              </div>
            </div>
          )}

          {/* Global inline error message */}
          {errorMsg && !formOpen && (
            <div
              role="alert"
              className="mt-5 rounded-lg border border-rose-400/50 bg-rose-950/40 px-4 py-3 text-xs sm:text-sm text-rose-100 flex items-start gap-2"
            >
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Expandable Verified Review Form */}
          {formOpen && !submitted && (
            <div className="mt-7 pt-7 border-t border-white/10">
              {!user ? (
                <div className="rounded-xl bg-asher-navy-deep/80 border border-white/12 p-6 text-center max-w-lg mx-auto space-y-4">
                  <div className="mx-auto h-10 w-10 rounded-full bg-asher-gold/12 border border-asher-gold/35 inline-flex items-center justify-center">
                    <Lock className="h-5 w-5 text-asher-gold" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white">
                      Verify with Google to Submit Your Rating
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Account verification blocks automated spam and fake reviews. Your Google
                      email is <strong className="text-white">never displayed publicly</strong>—you
                      choose your own display name or initials.
                    </p>
                  </div>
                  {errorMsg && (
                    <p role="alert" className="text-xs text-rose-300">
                      {errorMsg}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={() => void handleGoogleSignIn(false)}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60 shadow-md"
                  >
                    {authBusy ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Signing in...</span>
                      </>
                    ) : (
                      <span>Continue with Google</span>
                    )}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Verified account chip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-asher-navy-deep/75 border border-white/10 px-3.5 py-2 text-xs">
                    <span className="inline-flex items-center gap-2 text-slate-200 min-w-0">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        Verified account (private — never shown publicly)
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleSignOut()}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 hover:text-asher-gold cursor-pointer shrink-0"
                    >
                      <LogOut className="h-3 w-3" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reviewerName"
                        className="block text-xs sm:text-[13px] font-semibold text-asher-gold mb-1.5"
                      >
                        Public Display Name or Initials *
                      </label>
                      <input
                        id="reviewerName"
                        type="text"
                        required
                        minLength={REVIEW_LIMITS.reviewerNameMin}
                        maxLength={REVIEW_LIMITS.reviewerNameMax}
                        placeholder="e.g., Dawit T. — Project Engineer"
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        className={`${fieldBoxBase} border-white/18`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reviewOrganisation"
                        className="block text-xs sm:text-[13px] font-semibold text-asher-gold mb-1.5"
                      >
                        Organisation / Company{' '}
                        <span className="font-normal text-slate-400">(Optional)</span>
                      </label>
                      <input
                        id="reviewOrganisation"
                        type="text"
                        maxLength={REVIEW_LIMITS.organisationMax}
                        placeholder="e.g., Partner Utility or Contractor"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        className={`${fieldBoxBase} border-white/18`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reviewProjectRef"
                        className="block text-xs sm:text-[13px] font-semibold text-asher-gold mb-1.5"
                      >
                        Project or Service Category{' '}
                        <span className="font-normal text-slate-400">(Optional)</span>
                      </label>
                      <input
                        id="reviewProjectRef"
                        type="text"
                        maxLength={REVIEW_LIMITS.projectRefMax}
                        placeholder="e.g., Civil Works, Substation, HVAC, Supply"
                        value={projectRef}
                        onChange={(e) => setProjectRef(e.target.value)}
                        className={`${fieldBoxBase} border-white/18`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reviewEmail"
                        className="block text-xs sm:text-[13px] font-semibold text-asher-gold mb-1.5"
                      >
                        Work Email for Verification{' '}
                        <span className="font-normal text-slate-400">(Optional · Private)</span>
                      </label>
                      <input
                        id="reviewEmail"
                        type="email"
                        maxLength={REVIEW_LIMITS.emailMax}
                        placeholder="Stored isolated — admin &amp; you only"
                        value={verificationEmail}
                        onChange={(e) => setVerificationEmail(e.target.value)}
                        className={`${fieldBoxBase} border-white/18`}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="reviewComment"
                        className="block text-xs sm:text-[13px] font-semibold text-asher-gold"
                      >
                        Your Experience &amp; Feedback *
                      </label>
                      <span className="font-mono text-[10.5px] text-slate-400 tabular-nums">
                        {comment.length}/{REVIEW_LIMITS.commentMax}
                      </span>
                    </div>
                    <textarea
                      id="reviewComment"
                      rows={4}
                      required
                      minLength={REVIEW_LIMITS.commentMin}
                      maxLength={REVIEW_LIMITS.commentMax}
                      placeholder="Share brief feedback on safety, delivery quality, communication, or schedule reliability..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className={`${fieldBoxBase} border-white/18 min-h-[108px] resize-y leading-relaxed`}
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={consentToPublish}
                      onChange={(e) => setConsentToPublish(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#0d1d33] accent-asher-gold cursor-pointer shrink-0"
                    />
                    <span>
                      I give permission to display my star rating, comment, and chosen display
                      name/organisation after verification. My email remains strictly private.
                    </span>
                  </label>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-400/50 bg-rose-950/40 px-4 py-3 text-xs sm:text-sm text-rose-100 flex items-start gap-2"
                    >
                      <AlertCircle
                        className="h-4 w-4 text-rose-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Lock className="h-3.5 w-3.5 text-asher-gold/80 shrink-0" aria-hidden="true" />
                      <span>Zero PII on public records &middot; Approved by admin before publishing</span>
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shadow-md"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Submit for Verification</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Discreet Footer Strip with Admin Moderation Trigger */}
          <div className="mt-7 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-asher-gold/80 shrink-0" aria-hidden="true" />
              <span>All public reviews are verified &amp; tamper-protected</span>
            </span>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={COMPANY_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-slate-300 hover:text-asher-gold underline-offset-4 hover:underline transition-colors"
              >
                <span>Review on Google</span>
                <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
              </a>

              {isAdmin && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdminOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-asher-gold hover:text-white cursor-pointer"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{adminOpen ? 'Close Moderation' : 'Admin Moderation'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-slate-400 hover:text-white cursor-pointer"
                  >
                    <LogOut className="h-3 w-3" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Private Admin Moderation Queue */}
          {isAdmin && adminOpen && (
            <div className="mt-5 rounded-xl bg-[#0a1626] border border-asher-gold/40 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-asher-gold uppercase tracking-wide">
                    Private Review Moderation Queue
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Approve verified reviews to publish publicly. Original client ratings &amp; text
                    are locked against tampering.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { key: 'pending', label: `Pending (${pendingCount})` },
                      { key: 'approved', label: `Approved (${approvedCount})` },
                      { key: 'rejected', label: `Rejected (${rejectedCount})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setAdminTab(tab.key)}
                      className={`px-2.5 py-1.5 rounded-md font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        adminTab === tab.key
                          ? 'bg-asher-gold text-asher-navy-deep'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {loadingAdmin ? (
                <div className="py-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin text-asher-gold" aria-hidden="true" />
                  <span>Loading submissions...</span>
                </div>
              ) : filteredAdminReviews.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">
                  No {adminTab} reviews right now.
                </p>
              ) : (
                <div className="space-y-3">
                  {filteredAdminReviews.map((item) => {
                    const busy = moderatingId === item.id;
                    const revealed = Object.prototype.hasOwnProperty.call(privateEmails, item.id);
                    const emailVal = privateEmails[item.id];
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg bg-asher-navy border border-white/10 p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-xs font-bold text-asher-gold">
                                {item.rating}/5 ★
                              </span>
                              <span className="font-display text-sm font-bold text-white">
                                {item.reviewerName}
                              </span>
                              {item.organisation && (
                                <span className="text-xs text-slate-300">
                                  &middot; {item.organisation}
                                </span>
                              )}
                            </div>
                            <div className="font-mono text-[10.5px] text-slate-400 flex flex-wrap items-center gap-2">
                              {item.projectRef && <span>{item.projectRef}</span>}
                              <span>{item.dateLabel}</span>
                              <span
                                className={
                                  item.consentToPublish ? 'text-emerald-400' : 'text-amber-300'
                                }
                              >
                                {item.consentToPublish
                                  ? 'Consent: Publish OK'
                                  : 'Consent: Internal Only'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 flex-wrap">
                            {item.status !== 'approved' && (
                              <button
                                type="button"
                                disabled={busy || !item.consentToPublish}
                                title={
                                  item.consentToPublish
                                    ? 'Approve & publish review'
                                    : 'Reviewer marked this internal-only'
                                }
                                onClick={() => void handleModerate(item.id, 'approved')}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Approve</span>
                              </button>
                            )}
                            {item.status !== 'rejected' && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void handleModerate(item.id, 'rejected')}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-amber-500/25 text-amber-200 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Reject</span>
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleDeleteReview(item.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-rose-950/60 hover:bg-rose-800/70 border border-rose-400/35 text-rose-200 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-wrap">
                          &ldquo;{item.comment}&rdquo;
                        </p>

                        <div className="pt-2 border-t border-white/8 flex items-center gap-2 text-[11px]">
                          {!revealed ? (
                            <button
                              type="button"
                              onClick={() => void handleRevealPrivateEmail(item.id)}
                              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-asher-gold cursor-pointer"
                            >
                              <Mail className="h-3 w-3" aria-hidden="true" />
                              <span>Check private verification email</span>
                            </button>
                          ) : emailVal ? (
                            <span className="inline-flex items-center gap-1.5 text-slate-200 font-mono">
                              <Mail className="h-3 w-3 text-asher-gold" aria-hidden="true" />
                              <span>{emailVal}</span>
                              <span className="text-slate-400 font-sans">(private)</span>
                            </span>
                          ) : (
                            <span className="text-slate-400">
                              No separate verification email provided.
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
