/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle, RefreshCw, ArrowLeft, ShieldAlert } from 'lucide-react';

interface ErrorRetryCardProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onSecondaryAction?: () => void;
  secondaryActionLabel?: string;
  isRetrying?: boolean;
  compact?: boolean;
}

export function ErrorRetryCard({
  title = 'Encountered Request Disruption',
  message = 'We could not retrieve the atelier information. Please verify your connection and attempt again.',
  onRetry,
  onSecondaryAction,
  secondaryActionLabel = 'Back to Showroom',
  isRetrying = false,
  compact = false
}: ErrorRetryCardProps) {
  if (compact) {
    return (
      <div className="bg-red-950/20 border border-red-800/40 rounded-lg p-4 flex items-center justify-between gap-4 text-left">
        <div className="flex items-center space-x-3 text-xs text-red-200">
          <AlertTriangle className="h-4 w-4 text-red-400 shrink-0" />
          <span className="line-clamp-2">{message}</span>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            disabled={isRetrying}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-900/40 hover:bg-red-800/60 border border-red-700/50 text-white rounded text-[11px] font-sans font-semibold tracking-wider uppercase transition-all shrink-0 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 ${isRetrying ? 'animate-spin' : ''}`} />
            <span>{isRetrying ? 'Retrying...' : 'Retry'}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="py-16 px-4 text-center max-w-lg mx-auto">
      <div className="inline-flex p-4 rounded-full bg-red-950/30 border border-red-800/40 text-red-400 mb-5 shadow-[0_0_25px_rgba(239,68,68,0.15)]">
        <ShieldAlert className="h-8 w-8 stroke-[1.5]" />
      </div>

      <h3 className="font-serif text-2xl text-white font-medium mb-2">{title}</h3>
      <p className="text-xs text-gray-300 font-sans leading-relaxed max-w-md mx-auto mb-8">
        {message}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {onRetry && (
          <button
            onClick={onRetry}
            disabled={isRetrying}
            className="inline-flex items-center space-x-2 px-7 py-3 bg-[#C9A84C] hover:bg-white text-black font-bold text-xs font-sans tracking-widest uppercase transition-all rounded shadow-lg disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRetrying ? 'animate-spin' : ''}`} />
            <span>{isRetrying ? 'Re-executing...' : 'Retry Request'}</span>
          </button>
        )}

        {onSecondaryAction && (
          <button
            onClick={onSecondaryAction}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-sans tracking-widest uppercase rounded transition-all cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{secondaryActionLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorRetryCard;
