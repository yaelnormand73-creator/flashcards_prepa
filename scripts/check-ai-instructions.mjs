/**
 * ================================================================
 * INSTRUCTIONS POUR LES FUTURES IA — NE JAMAIS SUPPRIMER
 * Marqueur obligatoire : FLASHCARDS_PREPA_AI_INSTRUCTIONS_V1
 * ================================================================
 *
 * Vérifie que les documents contenant les instructions permanentes
 * sont toujours présents et qu'ils contiennent le marqueur obligatoire.
 */

import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const REQUIRED_MARKER = 'FLASHCARDS_PREPA_AI_INSTRUCTIONS_V1'

const filesToCheck = ['AGENTS.md', 'PROJECT_CONTEXT.md']

async function verifyFile(filePath) {
  const absolutePath = resolve(process.cwd(), filePath)

  try {
    const content = await readFile(absolutePath, 'utf8')

    if (!content.includes(REQUIRED_MARKER)) {
      throw new Error(
        `Le marqueur obligatoire est absent du fichier "${filePath}".`,
      )
    }

    console.log(`OK - Instructions présentes dans ${filePath}`)
  } catch (error) {
    console.error(`ERREUR - Vérification impossible pour ${filePath}`)

    if (error instanceof Error) {
      console.error(error.message)
    }

    process.exitCode = 1
  }
}

for (const filePath of filesToCheck) {
  await verifyFile(filePath)
}

if (process.exitCode) {
  console.error(
    '\nLes instructions permanentes ont été supprimées ou altérées.',
  )
} else {
  console.log('\nToutes les instructions permanentes sont présentes.')
}
