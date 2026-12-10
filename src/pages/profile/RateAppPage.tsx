import React, { useState } from 'react';
import { ArrowLeft, Check, ExternalLink, MessageSquareHeart, Star } from 'lucide-react';
import { preferencesService } from '../../services/preferences';

interface RateAppPageProps {
  onBack: () => void;
}

// Configure a real Play Store / App Store URL only when published to a store.
const CONFIGURED_STORE_URL: string | null = null;

export const RateAppPage: React.FC<RateAppPageProps> = ({ onBack }) => {
  const existing = preferencesService.getLocalFeedback();
  const [rating, setRating] = useState<number>(existing?.rating || 0);
  const [comment, setComment] = useState<string>(existing?.comment || '');
  const [saved, setSaved] = useState(false);

  const handleSaveFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    preferencesService.saveLocalFeedback({
      rating,
      comment: comment.trim(),
      savedAt: Date.now(),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Share your experience with ALL IN ONE APP
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-6">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 rounded-3xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
            <MessageSquareHeart className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Rate Your Experience
          </h1>
          <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-md mx-auto">
            {CONFIGURED_STORE_URL
              ? 'Enjoying ALL IN ONE APP? Leave a rating on the app store.'
              : 'You are using the offline-first PWA edition. Record your personal experience rating and feedback notes locally below.'}
          </p>
        </div>

        {CONFIGURED_STORE_URL ? (
          <div className="text-center">
            <a
              href={CONFIGURED_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-6 rounded-2xl bg-accent-300 text-[#111311] font-bold text-sm inline-flex items-center gap-2 shadow-sm"
            >
              <span>Open App Store Listing</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <form onSubmit={handleSaveFeedback} className="space-y-5 max-w-md mx-auto">
            {/* Star Selector */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= rating;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5 stars`}
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center transition active:scale-90 ${
                      active
                        ? 'bg-accent-300 text-[#111311] shadow-sm'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#9BA399]'
                    }`}
                  >
                    <Star className={`h-6 w-6 ${active ? 'fill-current' : ''}`} />
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="feedback-comment"
                className="block text-xs font-semibold text-[#646A63] dark:text-[#9BA399] mb-2"
              >
                Feedback Notes (Saved locally on device)
              </label>
              <textarea
                id="feedback-comment"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What do you like most, or what would make ALL IN ONE APP even better?"
                className="w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-sm text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] focus:outline-none focus:ring-2 focus:ring-accent-400 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={rating === 0}
              className="w-full min-h-[48px] rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-40 transition"
            >
              <Check className="h-4 w-4" />
              <span>Save Feedback Locally</span>
            </button>

            {saved && (
              <p className="rounded-xl bg-accent-100 dark:bg-accent-900 p-3 text-center text-xs font-bold text-accent-700 dark:text-accent-300">
                Thank you! Your {rating}-star feedback has been saved on your device.
              </p>
            )}
          </form>
        )}
      </section>
    </div>
  );
};
