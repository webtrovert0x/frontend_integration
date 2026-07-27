'use client';

import React, { useEffect } from 'react';
import { App } from '../hooks/anything';
import ConnectButton from './Button';

export default function CounterComponent() {
  const { viewNumber, setNumber, increment, data, isPending, isError, isSuccess } = App();

  useEffect(() => {
    console.log('viewNumber status:', viewNumber.status);
    console.log('viewNumber data:', viewNumber.data);
    console.log('viewNumber isPending:', viewNumber.isPending);
    console.log('viewNumber isError:', viewNumber.isError);
    console.log('viewNumber error:', viewNumber.error);
  }, [viewNumber]); 

  return (
    <div className="flex flex-col gap-6 p-8 bg-white/10 backdrop-blur-xl dark:bg-black/40 border border-zinc-200 dark:border-white/10 rounded-3xl shadow-2xl max-w-md w-full transition-all duration-300 hover:shadow-indigo-500/10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-500 to-purple-600">
          Smart Contract
        </h2>

        <ConnectButton />
        {/* <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div> */}
      </div>
      
      {/* View Number Section */}
      <div className="group relative w-full bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800/50 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Current Number</p>
        <div className="text-5xl font-mono font-black text-zinc-800 dark:text-zinc-100 mb-4">
          {viewNumber.data?.toString() || 'N/A'}
        </div>
        <button 
          onClick={() => viewNumber?.refetch?.()}
          className="relative w-full py-2.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors font-semibold text-sm flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Refresh Data
        </button>
      </div>

      {/* Actions Section */}

      {/* input field */}
      <div>
        <input type="number" placeholder="Enter number" />
      </div>
      <div className="w-full flex gap-4">
        <button
          onClick={() => setNumber(BigInt(document.querySelector('input')?.value || '0'))}
          disabled={isPending}
          className="relative flex-1 py-3.5 px-4 bg-linear-to-tr from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/20 transition-all font-bold active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex justify-center items-center"
        >
          Set Number
        </button>
        <button
          onClick={() => increment()}
          disabled={isPending}
          className="relative flex-1 py-3.5 px-4 bg-linear-to-tr from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl shadow-lg shadow-indigo-500/20 transition-all font-bold active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex justify-center items-center"
        >
          Increment
        </button>
      </div>

      {/* Transaction Status Section */}
      <div className="w-full space-y-2">
        {isPending && (
          <div className="flex items-center gap-3 text-amber-700 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400 p-4 rounded-xl border border-amber-200 dark:border-amber-500/20 animate-pulse">
            <svg className="animate-spin h-5 w-5 shrink-0" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="font-semibold text-sm">Transaction Pending...</span>
          </div>
        )}
        
        {isError && (
          <div className="flex items-center gap-3 text-red-700 bg-red-50 dark:bg-red-500/10 dark:text-red-400 p-4 rounded-xl border border-red-200 dark:border-red-500/20">
            <div className="bg-red-100 dark:bg-red-500/20 p-1 rounded-full shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <span className="font-semibold text-sm">Transaction Failed</span>
          </div>
        )}
        
        {isSuccess && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 text-emerald-700 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 p-4 rounded-xl border border-emerald-200 dark:border-emerald-500/20">
              <div className="bg-emerald-100 dark:bg-emerald-500/20 p-1 rounded-full shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-semibold text-sm">Success!</span>
            </div>
            {data && (
              <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/50 p-2 rounded-lg truncate text-center border border-zinc-200 dark:border-zinc-700">
                {data.toString()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
