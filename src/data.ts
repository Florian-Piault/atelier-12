import programme from './programme.json'

function exercises(id: 'A' | 'B') {
  return programme.seances.find(s => s.id === id)!.exercices.map(e => ({
    id: e.id, name: e.nom, reps: e.repetitions, primary: e.muscle_principal,
    secondary: e.muscles_secondaires, steps: e.etapes, youtube: e.video_youtube,
    gif: e.animation_dataset, chain: 'enchainer_avec' in e ? e.enchainer_avec : undefined,
  }))
}
export const sessions = { A: exercises('A'), B: exercises('B') }
