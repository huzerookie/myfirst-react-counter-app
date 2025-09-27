import FirstComponent from "./FirstComponent"
import SecondComponent from "./SecondComponent"
import { FirstComponentV2 } from "./FirstComponent"

export default function LearningComponent(){
    return (
        <>
        <FirstComponent>FirstComponent</FirstComponent>
        <SecondComponent>SecondComponent</SecondComponent>
        <FirstComponentV2>FirstComponentV2</FirstComponentV2>
        </>
    )
}