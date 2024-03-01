import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="w-96 h-96  items-center gap-3 inline-flex m-10">
        <img
          className="w-60 h-80 rounded blur-none"
          src="https://via.placeholder.com/234x350"
        />
        <img
          className="w-60 h-80 rounded blur-none"
          src="https://via.placeholder.com/234x350"
        />
        <img
          className="w-60 h-80 rounded"
          src="https://via.placeholder.com/234x350"
        />
        <img
          className="w-64 h-96 rounded"
          src="https://via.placeholder.com/255x380"
        />
        <img
          className="w-60 h-96 rounded"
          src="https://via.placeholder.com/236x354"
        />
        <img
          className="w-60 h-80 rounded blur-none"
          src="https://via.placeholder.com/236x350"
        />
        <img
          className="w-60 h-80 rounded blur-none"
          src="https://via.placeholder.com/236x350"
        />
      </div>

      <div className="flex justify-center">
        <div className="w-96 h-44 p-10 bg-slate-100 rounded border border-slate-200 flex-col justify-center items-start gap-6">
          <div className="text-indigo-950 text-base font-bold font-['Quicksand']">
            Unleash your creativity at Studio Pinya - where stories come to
            life.
            <br />
            Join us and share your unique voice with the world
          </div>
          <div className="flex justify-start items-center gap-3">
            <div className="px-5 py-3 bg-emerald-500 rounded flex justify-center items-center gap-2.5">
              <div className="text-white text-sm font-bold font-['Quicksand']">
                Start Writing
              </div>
            </div>
            <div className="px-5 py-3 bg-indigo-950 rounded flex justify-center items-center gap-2.5">
              <div className="text-white text-sm font-bold font-['Quicksand']">
                Sign Up
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
