import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ArrayState from './ArrayState'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <ArrayState />
      </ProblemAnswer>
    </Problems>
  )
}
