import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import PhoneNumberInput from './PhoneNumberInput'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <PhoneNumberInput />
      </ProblemAnswer>
    </Problems>
  )
}
