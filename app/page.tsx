import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <svg
          className="dark:invert"
          width="180"
          height="38"
          viewBox="0 0 394 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M262.064 45.109h20.155v26.046h-20.155V45.109zm-29.351 26.046h-18.775V27.502h18.775v43.653zm70.812-43.653h18.774v43.653h-18.774V27.502zm12.308-25.793c-6.287 0-11.385 5.068-11.385 11.317 0 6.251 5.098 11.319 11.385 11.319 6.285 0 11.382-5.068 11.382-11.319 0-6.249-5.097-11.317-11.382-11.317zm25.962 25.793h19.54v24.288c0 4.3 1.258 6.551 5.214 6.551.488 0 1.255-.07 1.874-.213v15.908c-1.854.498-4.632.783-7.799.783-12.721 0-18.375-6.551-18.375-18.918V45.111h-12.261v-17.61h11.807V15.556h19.54v11.946zm20.596 0h17.925v43.653h-17.925V27.502zm9.157-25.793c-6.284 0-11.382 5.068-11.382 11.317 0 6.251 5.098 11.319 11.382 11.319 6.287 0 11.384-5.068 11.384-11.319 0-6.249-5.097-11.317-11.384-11.317zm36.19 25.793h18.397V39.42h.231c2.091-8.312 8.448-12.632 17.078-12.632 1.341 0 2.502.139 3.565.352v17.472c-1.399-.355-3.091-.57-5.111-.57-8.324 0-14.615 6.059-14.615 17.653v29.462h-19.545V27.502zm50.317-1.121c-15.698 0-26.657 11.531-26.657 28.534 0 16.514 10.959 28.113 26.657 28.113 15.699 0 26.658-11.599 26.658-28.113 0-17.003-10.959-28.534-26.658-28.534zm0 41.516c-5.83 0-8.915-5.918-8.915-12.982 0-7.145 3.085-13.407 8.915-13.407 5.865 0 8.95 6.262 8.95 13.407 0 7.064-3.085 12.982-8.95 12.982zm62.469-40.395c-16.712 0-26.082 11.104-26.082 28.179 0 17.148 9.37 28.463 26.082 28.463 11.776 0 20.364-5.918 24.186-16.489h-18.068c-1.63 2.924-4.225 4.062-7.144 4.062-4.148 0-7.902-2.778-8.625-8.475h35.342c.162-1.789.231-3.642.231-5.556 0-16.299-8.489-30.184-25.922-30.184zm-8.237 20.485c1.071-4.708 4.226-7.562 7.768-7.562 3.659 0 6.694 2.781 7.231 7.562h-15.003V47.99H205.1L163.637 0H142.61V80h18.775V25.787zm-146.421 21.03l21.246-28.841h22.697l-29.743 38.077 31.967 42.842h-23.364L69.878 54.008 48.06 81.085H25.328l29.78-38.163L23.23 0h23.363z" fill="#000"/>
        </svg>
        <ol className="list-inside list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li className="mb-2">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-semibold">
              app/page.tsx
            </code>
            .
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="dark:invert"
              width="20"
              height="20"
              viewBox="0 0 116 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M57.5 0L115 100H0L57.5 0Z" fill="currentColor"/>
            </svg>
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
