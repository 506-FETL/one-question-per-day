import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Previous from './Previous'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <Previous />
      </ProblemAnswer>
    </Problems>
  )
}
