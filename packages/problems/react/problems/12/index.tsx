import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import PhoneNumberInput from './PhoneNumberInput'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 电话号码" instruction="输入、粘贴或删除数字，观察括号和连字符。">
        <PhoneNumberInput />
      </ProblemAnswer>
    </Problems>
  )
}
