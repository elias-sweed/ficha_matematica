import React from 'react';

const Worksheet: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-slate-950/60 backdrop-blur-md shadow-[0_0_30px_rgba(255,0,100,0.15)] rounded-2xl p-8 md:p-12 border border-pink-500/30">
      
      <header className="text-center mb-10 border-b border-pink-500/30 pb-6">
        <h1 className="text-3xl font-bold text-white uppercase tracking-wide drop-shadow-md">
          Explicamos y creamos problemas
        </h1>
        <p className="text-pink-300 mt-2 font-medium">Resuelve el problema de dos etapas</p>
      </header>

      {/* SECCIÓN 1: El problema de los frascos */}
      <section className="mb-12">
        <div className="bg-pink-950/40 p-6 rounded-xl border border-pink-500/40 mb-6 shadow-inner">
          <p className="text-lg leading-relaxed text-slate-100 font-medium">
            <span className="font-bold text-pink-400">1. Lee el siguiente problema:</span> <br/>
            Los estudiantes de un salón recolectaron 34 frascos de café para una manualidad por el día de la madre. Luego, los estudiantes trajeron 22 frascos más. Si por la tarde nos dimos cuenta que 13 estaban rotos y no servían, los retiramos. ¿Cuántos frascos de café nos quedaron al final?
          </p>
        </div>

        <h3 className="font-bold text-xl mb-4 text-pink-300">2. Responde las preguntas para comprender:</h3>
        
        <div className="space-y-4">
          <Question label="a) ¿De qué trata el problema?" />
          <Question label="b) ¿Cuántos frascos había al inicio?" />
          <Question label="c) ¿Cuántos frascos trajeron después?" />
          <Question label="d) ¿Qué paso con los 13 frascos que estaban rotos?" />
          <Question label="e) ¿Qué nos pide averiguar el problema?" />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="border-2 border-dashed border-pink-500/50 bg-slate-900/40 rounded-xl p-6 min-h-50 flex items-center justify-center transition-all hover:border-pink-400 hover:bg-slate-900/60">
              <span className="text-pink-200/70 font-medium text-center">Espacio para: <br/>Representación con material base diez</span>
           </div>
           <div className="border-2 border-dashed border-pink-500/50 bg-slate-900/40 rounded-xl p-6 min-h-30 flex items-center justify-center transition-all hover:border-pink-400 hover:bg-slate-900/60">
              <span className="text-pink-200/70 font-medium text-center">Espacio para: <br/>Representación Simbólica</span>
           </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center bg-emerald-950/40 p-4 rounded-lg border border-emerald-500/40 shadow-inner">
          <span className="font-bold text-emerald-400 mr-2">Respuesta:</span>
          <span className="text-emerald-200">Nos quedaron al final</span>
          <input 
            type="text" 
            className="mx-2 w-20 border-b-2 border-emerald-500 bg-transparent text-white text-center focus:outline-none focus:border-emerald-300 transition-colors" 
          />
          <span className="text-emerald-200">frascos de café.</span>
        </div>
      </section>

      {/* SECCIÓN 2: Crear problema propio */}
      <section className="pt-8 border-t border-pink-500/30">
        <h2 className="text-2xl font-bold text-white mb-6">
          <span className="text-pink-400">3.</span> Crea tu propio problema de dos etapas
        </h2>
        
        <textarea 
          className="w-full bg-slate-900/50 border border-pink-500/30 text-white rounded-xl p-4 min-h-30 focus:ring-2 focus:ring-pink-500 focus:border-transparent focus:outline-none mb-6 placeholder-slate-500 transition-all"
          placeholder="Escribe tu problema aquí..."
        ></textarea>

        <h3 className="font-bold text-xl mb-4 text-pink-300">4. Responde las preguntas para comprender:</h3>
        <div className="space-y-4">
          <Question label="a) ¿........................................................................?" />
          <Question label="b) ¿........................................................................?" />
          <Question label="c) ¿........................................................................?" />
          <Question label="d) ¿........................................................................?" />
        </div>
      </section>
    </div>
  );
};

// Sub-componente actualizado para modo oscuro/neón
const Question = ({ label }: { label: string }) => (
  <div className="flex flex-col">
    <label className="text-slate-200 font-medium mb-1">{label}</label>
    <input 
      type="text" 
      className="w-full border-b border-pink-500/40 focus:border-pink-400 bg-transparent py-2 text-white placeholder-slate-600 focus:outline-none transition-colors"
      placeholder="Escribe tu respuesta..."
    />
  </div>
);

export default Worksheet;