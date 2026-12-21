import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#b84a39]">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        No encontramos esta guía de costura
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600">
        La URL solicitada no existe o ha sido movida. Puedes volver al inicio o usar nuestro
        Selector Interactivo de Agujas.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#0d121c] px-5 py-3 font-display text-sm font-bold text-white hover:bg-slate-800"
        >
          Volver al Inicio
        </Link>
        <Link
          href="/selector/"
          className="rounded-xl bg-[#c89648] px-5 py-3 font-display text-sm font-bold text-[#0d121c] hover:bg-[#dfb36b]"
        >
          Abrir Selector de Agujas
        </Link>
      </div>
    </div>
  );
}
