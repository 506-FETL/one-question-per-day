import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Hover from './Hover'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <Hover />
      </ProblemAnswer>
    </Problems>
  )
}
