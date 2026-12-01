import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FocusRegion from './FocusRegion'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <FocusRegion />
      </ProblemAnswer>
    </Problems>
  )
}
