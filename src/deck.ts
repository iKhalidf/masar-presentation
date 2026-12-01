import { CalculatorIdea, DepartureProblem, Glossary, IdeaChapter, ProblemChapter, BuiltChapter, SFACContext } from './slides/Context'
import { Cover } from './slides/Cover'
import { Copilot } from './slides/Copilot'
import { Dashboard } from './slides/Dashboard'
import { DataSources } from './slides/DataSources'
import { Findings } from './slides/Findings'
import { CalculatorCase } from './slides/CalculatorCase'
import { Commitment, Links } from './slides/Outlook'
import { Workflow, workflowStepCount } from './slides/Workflow'

export const slides = [
  { name: 'MASAR', Component: Cover },
  { name: 'The problem', Component: ProblemChapter },
  { name: 'Why departure routes matter', Component: DepartureProblem },
  { name: 'MASAR and SFAC', Component: SFACContext, legacyHash: '#slide-3A' },
  { name: 'The terms we need', Component: Glossary },
  { name: 'The data behind MASAR', Component: DataSources, legacyHash: '#slide-4A' },
  { name: 'The idea', Component: IdeaChapter },
  { name: 'A what-if calculator for departure routes', Component: CalculatorIdea },
  { name: 'How the calculator works', Component: Workflow, stepCount: workflowStepCount },
  { name: 'What we built', Component: BuiltChapter },
  { name: 'The calculator today', Component: CalculatorCase },
  { name: 'What the calculator taught us', Component: Findings },
  { name: 'Masar Copilot', Component: Copilot },
  { name: 'The departure dashboard', Component: Dashboard },
  { name: 'Explore the project', Component: Links, legacyHash: '#slide-17' },
  { name: 'Thank you', Component: Commitment, legacyHash: '#slide-18' },
]
