import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.mdx'
import Request from './Request'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <Request />
      </ProblemAnswer>
    </Problems>
  )
}
