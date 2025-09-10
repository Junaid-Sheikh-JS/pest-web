import React from 'react';

function Btn({ val }) {
  return (
    <div>
      <button className="px-4 py-2 rounded-3xl font-bold bg-[var(--primary)] text-[var(--white)] hover:bg-[var(--hover)] hover:-translate-y-1 scale-100 hover:scale-105 shadow-xl transition-all duration-300">
        {val}
      </button>
    </div>
  );
}

export default Btn;
