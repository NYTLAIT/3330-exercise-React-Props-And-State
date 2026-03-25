import { useState } from 'react'

import './App.css'
import Counter from './Counter'

function App() {
    const [counts, setCounts] = useState([0, 0, 0, 0])
    const steps = [1, 3, 5, 10]

    const updateCount = (index, step) => {
        const newCounts = [...counts]
        newCounts[index] += step
        setCounts(newCounts)
    }

    return (
        counts.map((count, index) => {
            return (
                <Counter
                    key={index}
                    value={count}
                    increment={() => updateCount(index, +steps[index])}
                    decrement={() => updateCount(index, -steps[index])}
                />
            )
        })
    )
}

export default App
