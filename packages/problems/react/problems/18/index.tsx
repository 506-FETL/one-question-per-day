import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.mdx'
import UpdateEffect from './UpdateEffect'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <UpdateEffect />
      </ProblemAnswer>
    </Problems>
  )
}
