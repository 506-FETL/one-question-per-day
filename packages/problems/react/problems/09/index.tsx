import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.mdx'
import Toggle from './Toggle'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <Toggle />
      </ProblemAnswer>
    </Problems>
  )
}
