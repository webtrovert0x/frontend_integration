import { useReadContract, useWriteContract } from 'wagmi'
import { abi } from '../lib/abi'

const CounterAddress = '0x1308Bcc49Fd9E4Ef533C0915E6cb3a0A0D16CBf5'

export function App() { 

    const {data, isPending, isError, isSuccess, writeContract}  = useWriteContract()


  const viewNumber = useReadContract({
    abi: abi,
    address: CounterAddress,
    functionName: 'number'
  }) 

  const setNumber = writeContract({
    abi: abi,
    address: CounterAddress,
    functionName: 'setNumber',
    args: []
  })

  const increment= writeContract({
    abi: abi,
    address: CounterAddress,
    functionName: 'increment',
    args: []
  })
  return {viewNumber, setNumber, increment, data, isPending, isError, isSuccess}
}
