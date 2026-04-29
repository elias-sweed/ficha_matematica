import React from 'react';

const Worksheet: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl p-8 md:p-12 border border-slate-200">
      
      <header className="text-center mb-10 border-b pb-6">
        <h1 className="text-3xl font-bold text-slate-800 uppercase tracking-wide">
          Explicamos y creamos problemas
        </h1>
        <p className="text-slate-500 mt-2">Resuelve el problema de dos etapas</p>
      </header>

      {/* SECCIÓN 1: El problema de los frascos */}
      <section className="mb-12">
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-6">
          <p className="text-lg leading-relaxed text-slate-800 font-medium">
            <span className="font-bold text-blue-600">1. Lee el siguiente problema:</span> <br/>
            Los estudiantes de un salón recolectaron 34 frascos de café para una manualidad por el día de la madre. Luego, los estudiantes trajeron 22 frascos más. Si por la tarde nos dimos cuenta que 13 estaban rotos y no servían, los retiramos. ¿Cuántos frascos de café nos quedaron al final?
          </p>
        </div>

        <h3 className="font-bold text-xl mb-4 text-slate-700">2. Responde las preguntas para comprender:</h3>
        
        <div className="space-y-4">
          <Question label="a) ¿De qué trata el problema?" />
          <Question label="b) ¿Cuántos frascos había al inicio?" />
          <Question label="c) ¿Cuántos frascos trajeron después?" />
          <Question label="d) ¿Qué paso con los 13 frascos que estaban rotos?" />
          <Question label="e) ¿Qué nos pide averiguar el problema?" />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 min-h-50 flex items-center justify-center">
              <span className="text-slate-400 font-medium">Espacio para: Representación con material base diez</span>
           </div>
           <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 min-h-30 flex items-center justify-center">
              <span className="text-slate-400 font-medium">Espacio para: Representación Simbólica</span>
           </div>
        </div>

        <div className="mt-6 flex items-center bg-green-50 p-4 rounded-lg border border-green-200">
          <span className="font-bold text-green-800 mr-2">Respuesta:</span>
          <span className="text-green-700">Nos quedaron al final</span>
          <input type="text" className="mx-2 w-20 border-b-2 border-green-500 bg-transparent text-center focus:outline-none" />
          <span className="text-green-700">frascos de café.</span>
        </div>
      </section>

      {/* SECCIÓN 2: Crear problema propio */}
      <section className="pt-8 border-t-2 border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          3. Crea tu propio problema de dos etapas
        </h2>
        
        <textarea 
          className="w-full bg-slate-50 border border-slate-300 rounded-xl p-4 min-h-30 focus:ring-2 focus:ring-blue-400 focus:outline-none mb-6"
          placeholder="Escribe tu problema aquí..."
        ></textarea>

        <h3 className="font-bold text-xl mb-4 text-slate-700">4. Responde las preguntas para comprender:</h3>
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

// Sub-componente para las preguntas con línea de respuesta
const Question = ({ label }: { label: string }) => (
  <div className="flex flex-col">
    <label className="text-slate-700 font-medium mb-1">{label}</label>
    <input 
      type="text" 
      className="w-full border-b border-slate-300 focus:border-blue-500 bg-transparent py-2 focus:outline-none transition-colors"
      placeholder="Escribe tu respuesta..."
    />
  </div>
);

export default Worksheet;