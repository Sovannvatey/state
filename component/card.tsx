import { increment } from "@/lib/features/counter/counterSlice"
import { useAppDispatch, useAppSelector } from "@/lib/features/hook"


export default function Card(){
    //get Global state
        const count = useAppSelector((state) => state.counter.value)

        const dispatch = useAppDispatch()
        
    return(
        <section>
            <p>Calling Global State: {count}</p>
            <button onClick={() => dispatch(increment())}>Increment</button>
        </section>
    )
}