<script lang="ts">
  type OptionItem = {
    value: number;
    label: string;
  };

  type Question = {
    id: number;
    text: string;
    options: OptionItem[];
  };

  const QUESTIONS: Question[] = [
    {
      id: 1,
      text: "¿Cómo compararías tu velocidad de lectura actual con la de otras personas de tu misma edad y nivel educativo?",
      options: [
        { value: 0, label: "Por encima del promedio" },
        { value: 1, label: "1" },
        { value: 2, label: "Promedio" },
        { value: 3, label: "3" },
        { value: 4, label: "Por debajo del promedio" },
      ],
    },
    {
      id: 2,
      text: "¿Cuánto leés en relación con tu trabajo (si estás jubilado o no trabajás actualmente, cuánto leías cuando trabajabas)?",
      options: [
        { value: 0, label: "Muchísimo" },
        { value: 1, label: "1" },
        { value: 2, label: "Algo" },
        { value: 3, label: "3" },
        { value: 4, label: "Nada" },
      ],
    },
    {
      id: 3,
      text: "¿Cuánta dificultad tuviste para aprender ortografía (a escribir sin errores) en la escuela primaria?",
      options: [
        { value: 0, label: "Ninguna" },
        { value: 1, label: "1" },
        { value: 2, label: "Algo" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 4,
      text: "¿Cómo compararías tu ortografía actual con la de otras personas de tu misma edad y nivel educativo?",
      options: [
        { value: 0, label: "Por encima del promedio" },
        { value: 1, label: "1" },
        { value: 2, label: "Promedio" },
        { value: 3, label: "3" },
        { value: 4, label: "Por debajo del promedio" },
      ],
    },
    {
      id: 5,
      text: "¿Tus padres alguna vez consideraron hacerte repetir algún grado en la escuela por bajo rendimiento académico (no por enfermedad)?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "Lo hablaron, pero no lo hicieron" },
        { value: 2, label: "Repetí 1 grado" },
        { value: 3, label: "Repetí 2 grados" },
        { value: 4, label: "Abandoné la escuela" },
      ],
    },
    {
      id: 6,
      text: "¿Alguna vez tenés dificultad para recordar nombres de personas o de lugares?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 7,
      text: "¿Tenés dificultad para recordar direcciones, números de teléfono o fechas?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 8,
      text: "¿Tenés dificultad para recordar instrucciones verbales complejas?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 9,
      text: "¿Actualmente invertís el orden de letras o números cuando leés o escribís?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 10,
      text: "¿Cuántos libros leés por placer cada año?",
      options: [
        { value: 0, label: "Más de 10" },
        { value: 1, label: "6 a 10" },
        { value: 2, label: "2 a 5" },
        { value: 3, label: "1 a 2" },
        { value: 4, label: "Ninguno" },
      ],
    },
    {
      id: 11,
      text: "¿Cuántas revistas leés por placer cada mes?",
      options: [
        { value: 0, label: "5 o más" },
        { value: 1, label: "3 a 4 con regularidad" },
        { value: 2, label: "1 a 2 con regularidad" },
        { value: 3, label: "1 a 2 de forma irregular" },
        { value: 4, label: "Ninguna" },
      ],
    },
    {
      id: 12,
      text: "¿Leés diarios de lunes a viernes?",
      options: [
        { value: 0, label: "Todos los días" },
        { value: 1, label: "1 vez por semana" },
        { value: 2, label: "De vez en cuando" },
        { value: 3, label: "Rara vez" },
        { value: 4, label: "Nunca" },
      ],
    },
    {
      id: 13,
      text: "¿Leés el diario los domingos?",
      options: [
        { value: 0, label: "Completo cada domingo" },
        { value: 1, label: "Lo hojeo cada semana" },
        { value: 2, label: "De vez en cuando" },
        { value: 3, label: "Rara vez" },
        { value: 4, label: "Nunca" },
      ],
    },
    {
      id: 14,
      text: "¿Cuál de las siguientes opciones describe mejor tu actitud hacia la escuela cuando eras chico/a?",
      options: [
        { value: 0, label: "Me encantaba; era mi actividad favorita" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Odiaba la escuela; trataba de faltar" },
      ],
    },
    {
      id: 15,
      text: "¿Cuánta dificultad tuviste para aprender a leer en la escuela primaria?",
      options: [
        { value: 0, label: "Ninguna" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 16,
      text: "¿Cuánta ayuda extra necesitaste cuando aprendías a leer en la escuela primaria?",
      options: [
        { value: 0, label: "Ninguna ayuda" },
        { value: 1, label: "Ayuda de amigos" },
        { value: 2, label: "Ayuda de docentes o padres" },
        { value: 3, label: "Particular o clase especial (1 año)" },
        { value: 4, label: "Particular o clase especial (2+ años)" },
      ],
    },
    {
      id: 17,
      text: "¿Alguna vez invertiste el orden de letras o números cuando eras chico/a?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 18,
      text: "¿Tuviste dificultad para aprender los nombres de las letras y/o de los colores cuando eras chico/a?",
      options: [
        { value: 0, label: "No" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima" },
      ],
    },
    {
      id: 19,
      text: "¿Cómo compararías tu habilidad de lectura con la de tus compañeros en la escuela primaria?",
      options: [
        { value: 0, label: "Por encima del promedio" },
        { value: 1, label: "1" },
        { value: 2, label: "Promedio" },
        { value: 3, label: "3" },
        { value: 4, label: "Por debajo del promedio" },
      ],
    },
    {
      id: 20,
      text: "Todos los estudiantes tienen dificultades de vez en cuando. En comparación con el resto de tu clase, ¿cuánto te costaba completar tus tareas?",
      options: [
        { value: 0, label: "Nada" },
        { value: 1, label: "Menos que a la mayoría" },
        { value: 2, label: "Más o menos lo mismo" },
        { value: 3, label: "Más que a la mayoría" },
        { value: 4, label: "Mucho más que a la mayoría" },
      ],
    },
    {
      id: 21,
      text: "¿Tuviste dificultad en las materias de Lengua / Literatura en el secundario o en la universidad?",
      options: [
        { value: 0, label: "No; las disfrutaba y me iba bien" },
        { value: 1, label: "1" },
        { value: 2, label: "Algo" },
        { value: 3, label: "3" },
        { value: 4, label: "Muchísima; me iba mal" },
      ],
    },
    {
      id: 22,
      text: "¿Cuál es tu actitud actual hacia la lectura?",
      options: [
        { value: 0, label: "Muy positiva" },
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "Muy negativa" },
      ],
    },
    {
      id: 23,
      text: "¿Cuánto leés por placer actualmente?",
      options: [
        { value: 0, label: "Muchísimo" },
        { value: 1, label: "1" },
        { value: 2, label: "Algo" },
        { value: 3, label: "3" },
        { value: 4, label: "Nada" },
      ],
    },
  ];

  let sex: "male" | "female" | "" = "";
  let answers: Record<number, number> = {};
  let showResult = false;
  let validationMsg = "";

  $: answeredCount = Object.keys(answers).length;
  $: allAnswered = answeredCount === QUESTIONS.length && sex !== "";
  $: totalScore = Object.values(answers).reduce((acc, v) => acc + v, 0);

  $: riskInfo = (() => {
    if (!sex) return null;
    if (sex === "male") {
      if (totalScore < 37) return { level: "Riesgo mínimo", tone: "low", detail: "Puntaje menor a 37 puntos (referencia masculina IDA)." };
      if (totalScore <= 42) return { level: "Riesgo moderado", tone: "mid", detail: "Puntaje entre 37 y 42 puntos (referencia masculina IDA)." };
      return { level: "Riesgo significativo", tone: "high", detail: "Puntaje mayor a 42 puntos (referencia masculina IDA)." };
    }
    if (totalScore < 34) return { level: "Riesgo mínimo", tone: "low", detail: "Puntaje menor a 34 puntos (referencia femenina IDA)." };
    if (totalScore <= 39) return { level: "Riesgo moderado", tone: "mid", detail: "Puntaje entre 34 y 39 puntos (referencia femenina IDA)." };
    return { level: "Riesgo significativo", tone: "high", detail: "Puntaje mayor a 39 puntos (referencia femenina IDA)." };
  })();

  function selectAnswer(qId: number, val: number) {
    answers = { ...answers, [qId]: val };
    validationMsg = "";
  }

  function handleCalculate() {
    if (!sex) {
      validationMsg = "Elegí primero una opción de sexo biológico para aplicar los puntos de corte de la IDA.";
      return;
    }
    if (answeredCount < QUESTIONS.length) {
      const missing = QUESTIONS.filter((q) => answers[q.id] === undefined).map((q) => q.id);
      validationMsg = `Te falta responder ${missing.length} pregunta(s): ${missing.slice(0, 6).join(", ")}${missing.length > 6 ? "…" : ""}.`;
      return;
    }
    validationMsg = "";
    showResult = true;
  }

  function handleReset() {
    sex = "";
    answers = {};
    showResult = false;
    validationMsg = "";
  }
</script>

<section class="arhq-box" aria-label="Cuestionario interactivo ARHQ de la IDA">
  <div class="arhq-header">
    <span class="arhq-badge">Cuestionario interactivo · 23 preguntas</span>
    <h2 class="arhq-title">Autoevaluación de dislexia para adultos (ARHQ — IDA)</h2>
    <p class="arhq-subtitle">
      Traducción al español del <em>Adult Reading History Questionnaire</em> (Lefly &amp; Pennington, 2000).
      Marcá una opción por pregunta para calcular tu puntaje orientativo.
    </p>
  </div>

  <div class="arhq-sex-card">
    <span class="arhq-sex-label">1. Seleccioná sexo (según los puntos de corte de la IDA):</span>
    <div class="arhq-sex-options" role="radiogroup" aria-label="Sexo para puntos de corte">
      <button
        type="button"
        class="arhq-sex-btn"
        class:is-selected={sex === "female"}
        on:click={() => { sex = "female"; validationMsg = ""; }}
        aria-pressed={sex === "female"}
      >
        <span class="arhq-check">{sex === "female" ? "✓" : ""}</span>
        Femenino
      </button>
      <button
        type="button"
        class="arhq-sex-btn"
        class:is-selected={sex === "male"}
        on:click={() => { sex = "male"; validationMsg = ""; }}
        aria-pressed={sex === "male"}
      >
        <span class="arhq-check">{sex === "male" ? "✓" : ""}</span>
        Masculino
      </button>
    </div>
  </div>

  <div class="arhq-progress-row">
    <span>Progreso: <strong>{answeredCount} / {QUESTIONS.length}</strong></span>
    <div class="arhq-progress-track" aria-hidden="true">
      <div class="arhq-progress-fill" style={`width: ${Math.round((answeredCount / QUESTIONS.length) * 100)}%`}></div>
    </div>
  </div>

  <ol class="arhq-list">
    {#each QUESTIONS as q}
      <li class="arhq-item" class:is-answered={answers[q.id] !== undefined}>
        <p class="arhq-q-text">
          <span class="arhq-q-num">{q.id}.</span> {q.text}
        </p>
        <div class="arhq-options" role="radiogroup" aria-label={`Pregunta ${q.id}`}>
          {#each q.options as opt}
            {@const selected = answers[q.id] === opt.value}
            <button
              type="button"
              class="arhq-opt-btn"
              class:is-selected={selected}
              on:click={() => selectAnswer(q.id, opt.value)}
              aria-pressed={selected}
            >
              <span class="arhq-opt-top">
                <span class="arhq-radio">{selected ? "✓" : opt.value}</span>
              </span>
              <span class="arhq-opt-label">{opt.label}</span>
            </button>
          {/each}
        </div>
      </li>
    {/each}
  </ol>

  {#if validationMsg}
    <p class="arhq-alert" role="alert">{validationMsg}</p>
  {/if}

  <div class="arhq-actions">
    <button type="button" class="arhq-submit-btn" on:click={handleCalculate}>
      Calcular mi resultado
    </button>
    <button type="button" class="arhq-reset-btn" on:click={handleReset}>
      Reiniciar
    </button>
  </div>

  {#if showResult && riskInfo}
    <div class={`arhq-result tone-${riskInfo.tone}`} role="status">
      <div class="arhq-result-top">
        <span class="arhq-score">Puntaje total: <strong>{totalScore} / 92</strong></span>
        <span class="arhq-level">{riskInfo.level}</span>
      </div>
      <p class="arhq-result-detail">{riskInfo.detail}</p>
      <p class="arhq-result-note">
        <strong>Importante:</strong> este resultado es únicamente orientativo y <strong>no constituye un diagnóstico</strong>.
        Si te dio riesgo moderado o significativo, o si te quedaron dudas después de hacerlo, podés consultar con una profesional.
      </p>
      <a
        class="arhq-wa-link"
        href={`https://wa.me/5491168295601?text=${encodeURIComponent(`Hola Carina, completé el cuestionario ARHQ de dislexia en adultos en tu blog (puntaje: ${totalScore}/92, ${riskInfo.level}) y tengo algunas dudas.`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Consultar mis dudas por WhatsApp →
      </a>
    </div>
  {/if}
</section>

<style>
  .arhq-box {
    margin: 34px 0;
    padding: 24px 22px;
    background: #faf6ee;
    border: 1.5px solid #d9d1c3;
    border-radius: 16px;
    color: #2b3a42;
  }

  .arhq-header {
    margin-bottom: 20px;
  }

  .arhq-badge {
    display: inline-block;
    font-size: 0.82rem;
    font-weight: 700;
    color: #3f6f61;
    background: #e4ede8;
    border: 1px solid #b7cec3;
    border-radius: 999px;
    padding: 4px 12px;
    margin-bottom: 10px;
  }

  .arhq-title {
    margin: 0 0 8px;
    font-size: 1.45rem;
    line-height: 1.3;
    color: #1f3a47;
  }

  .arhq-subtitle {
    margin: 0;
    font-size: 0.96rem;
    line-height: 1.55;
    color: #465760;
  }

  .arhq-sex-card {
    background: #ffffff;
    border: 1px solid #dfd7c8;
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 18px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .arhq-sex-label {
    font-weight: 700;
    font-size: 0.95rem;
    color: #1f3a47;
  }

  .arhq-sex-options {
    display: flex;
    gap: 10px;
  }

  .arhq-sex-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 999px;
    border: 1.5px solid #c9c0b1;
    background: #faf6ee;
    color: #1f3a47;
    font-weight: 600;
    font-size: 0.92rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .arhq-sex-btn:hover {
    border-color: #3f6f61;
  }

  .arhq-sex-btn.is-selected {
    background: #e4ede8;
    border-color: #3f6f61;
    color: #1f3a47;
  }

  .arhq-check {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 1.5px solid #7d8b92;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.78rem;
    font-weight: 800;
    background: #ffffff;
    color: #3f6f61;
  }

  .arhq-sex-btn.is-selected .arhq-check {
    background: #3f6f61;
    border-color: #3f6f61;
    color: #ffffff;
  }

  .arhq-progress-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 18px;
    font-size: 0.9rem;
    color: #465760;
  }

  .arhq-progress-track {
    flex: 1;
    height: 8px;
    background: #e5ded0;
    border-radius: 999px;
    overflow: hidden;
  }

  .arhq-progress-fill {
    height: 100%;
    background: #3f6f61;
    transition: width 0.2s ease;
  }

  .arhq-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .arhq-item {
    background: #ffffff;
    border: 1px solid #e2dacb;
    border-radius: 12px;
    padding: 16px;
    transition: border-color 0.15s ease;
  }

  .arhq-item.is-answered {
    border-color: #b7cec3;
  }

  .arhq-q-text {
    margin: 0 0 12px;
    font-size: 0.98rem;
    line-height: 1.5;
    font-weight: 600;
    color: #1f3a47;
  }

  .arhq-q-num {
    color: #a24b35;
    font-weight: 800;
    margin-right: 4px;
  }

  .arhq-options {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
  }

  .arhq-opt-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    padding: 10px 6px;
    border-radius: 10px;
    border: 1.5px solid #dcd3c4;
    background: #faf6ee;
    color: #2b3a42;
    cursor: pointer;
    text-align: center;
    transition: all 0.15s ease;
  }

  .arhq-opt-btn:hover {
    border-color: #3f6f61;
    background: #f2f7f4;
  }

  .arhq-opt-btn.is-selected {
    border-color: #3f6f61;
    background: #e4ede8;
    color: #1f3a47;
  }

  .arhq-radio {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1.5px solid #8a969c;
    background: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.82rem;
    font-weight: 700;
    color: #1f3a47;
  }

  .arhq-opt-btn.is-selected .arhq-radio {
    background: #3f6f61;
    border-color: #3f6f61;
    color: #ffffff;
  }

  .arhq-opt-label {
    font-size: 0.78rem;
    line-height: 1.25;
    font-weight: 600;
  }

  .arhq-alert {
    margin: 16px 0 0;
    padding: 12px 14px;
    border-radius: 10px;
    background: #f5e2dc;
    border: 1px solid #dfb9ae;
    color: #8b3622;
    font-size: 0.92rem;
    font-weight: 600;
  }

  .arhq-actions {
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }

  .arhq-submit-btn {
    padding: 12px 22px;
    border-radius: 999px;
    border: none;
    background: #1f3a47;
    color: #faf6ee;
    font-weight: 700;
    font-size: 0.98rem;
    cursor: pointer;
  }

  .arhq-submit-btn:hover {
    background: #2b4d5e;
  }

  .arhq-reset-btn {
    padding: 11px 18px;
    border-radius: 999px;
    border: 1.5px solid #c9c0b1;
    background: #ffffff;
    color: #465760;
    font-weight: 600;
    font-size: 0.92rem;
    cursor: pointer;
  }

  .arhq-result {
    margin-top: 22px;
    padding: 20px;
    border-radius: 14px;
    border: 2px solid #b7cec3;
    background: #e4ede8;
  }

  .arhq-result.tone-mid {
    background: #faf1df;
    border-color: #dec28a;
  }

  .arhq-result.tone-high {
    background: #f5e2dc;
    border-color: #dfb9ae;
  }

  .arhq-result-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
  }

  .arhq-score {
    font-size: 1.15rem;
    color: #1f3a47;
  }

  .arhq-level {
    font-weight: 800;
    font-size: 1rem;
    padding: 4px 12px;
    border-radius: 999px;
    background: #ffffff;
    color: #1f3a47;
  }

  .arhq-result-detail,
  .arhq-result-note {
    margin: 0 0 10px;
    font-size: 0.94rem;
    line-height: 1.55;
  }

  .arhq-wa-link {
    display: inline-block;
    margin-top: 6px;
    padding: 10px 18px;
    border-radius: 999px;
    background: #3f6f61;
    color: #ffffff;
    font-weight: 700;
    font-size: 0.92rem;
    text-decoration: none;
  }

  @media (max-width: 680px) {
    .arhq-box {
      padding: 18px 14px;
    }

    .arhq-options {
      grid-template-columns: 1fr;
    }

    .arhq-opt-btn {
      flex-direction: row;
      justify-content: flex-start;
      text-align: left;
      padding: 10px 12px;
      gap: 10px;
    }
  }
</style>
