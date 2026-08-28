import React from 'react';
import { Printer, X } from 'lucide-react';
import { Order } from '../types';
import Invoice from './Invoice';

interface InvoiceModalProps {
  order: Order;
  onClose: () => void;
}

export default function InvoiceModal({ order, onClose }: InvoiceModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-neutral-950/90 z-[100] flex flex-col items-center justify-center p-4 overflow-y-auto backdrop-blur-md">
      
      {/* Ambient background glow behind the modal */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Control / Action Panel above the preview */}
      <div className="relative z-10 flex items-center justify-between w-full max-w-[4in] bg-neutral-900 border border-white/10 p-3.5 rounded-t-2xl text-white shadow-xl print:hidden">
        <div className="flex items-center space-x-2">
          <Printer className="h-4 w-4 text-[#C9A84C] animate-pulse" />
          <span className="text-[11px] font-sans font-bold tracking-[0.18em] uppercase text-neutral-200">Label Preview (4x6")</span>
        </div>
        <div className="flex items-center space-x-2.5">
          <button
            onClick={handlePrint}
            className="px-3.5 py-1.5 bg-[#C9A84C] hover:bg-white text-black text-[10px] font-sans font-extrabold uppercase tracking-widest rounded-md transition duration-200 shadow-md shadow-[#C9A84C]/10 cursor-pointer"
          >
            Print
          </button>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 text-neutral-400 hover:text-white rounded-md transition duration-200 cursor-pointer"
            aria-label="Close Invoice Preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 4x6 Preview Wrapper - realistic multi-layered drop shadow mimicking a physical piece of paper floating above a surface */}
      <div className="relative z-10 select-none print:shadow-none print:border-none">
        {/* Soft realistic page lift shadow effect behind the invoice card */}
        <div className="absolute -inset-1 bg-black/40 rounded-sm blur-lg opacity-80 pointer-events-none" />
        <div className="absolute top-2 left-2 right-2 bottom-0 bg-black/50 rounded-sm blur-md pointer-events-none" />
        <div className="absolute top-4 left-6 right-6 bottom-0 bg-[#000000]/40 rounded-md blur-xl pointer-events-none" />
        
        {/* Curved highlight lines on the physical sheet border */}
        <div className="relative overflow-hidden border border-black/30 rounded-[3px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(201,168,76,0.03)] bg-[#FAF9F5]">
          {/* Subtle warm paper lighting sheen overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12] pointer-events-none z-[5]" />
          <Invoice order={order} autoPrint={false} />
        </div>
      </div>

      {/* Helpful Hint */}
      <div className="relative z-10 mt-5 text-center print:hidden">
        <p className="text-[11px] text-neutral-400 font-sans tracking-wide max-w-xs leading-relaxed">
          Verify the layout margins, barcode, and details. Click <strong className="text-white font-semibold">Print</strong> to dispatch to your thermal label machine.
        </p>
      </div>

    </div>
  );
}
