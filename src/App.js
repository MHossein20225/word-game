function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-rgb-soft bg-[length:300%_300%] px-4 py-8 animate-gradient-shift">
      <section className="flex w-full max-w-[22rem] flex-col items-center gap-8 sm:gap-10">
        <h1 className="font-sans text-2xl font-semibold tracking-[0.28em] text-slate-800 sm:text-3xl">
          WORD GAME
        </h1>
        <div
          role="grid"
          aria-label="Five by five letter input grid"
          className="grid aspect-square w-full grid-rows-5 gap-2 sm:gap-3"
        >
          {Array.from({ length: 5 }, (_, rowIndex) => (
            <div role="row" className="grid grid-cols-5 gap-2 sm:gap-3" key={rowIndex}>
              {Array.from({ length: 5 }, (_, columnIndex) => (
                <input
                  aria-label={'Row ' + (rowIndex + 1) + ', column ' + (columnIndex + 1)}
                  autoCapitalize="characters"
                  autoComplete="off"
                  className="h-full w-full min-w-0 aspect-square rounded-lg border border-white/70 bg-white/65 text-center text-2xl font-semibold uppercase text-slate-800 shadow-sm shadow-slate-900/5 outline-none backdrop-blur-sm transition duration-200 hover:border-white focus:border-white focus:bg-white/90 focus:ring-2 focus:ring-violet-300/70 sm:rounded-xl sm:text-3xl"
                  key={columnIndex}
                  maxLength={1}
                  spellCheck={false}
                  type="text"
                />
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
