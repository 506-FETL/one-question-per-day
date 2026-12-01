import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FirstRender from './FirstRender'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <FirstRender />
      </ProblemAnswer>
    </Problems>
  )
}
