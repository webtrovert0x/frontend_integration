import { useReadContract, useWriteContract } from 'wagmi'
import { abi } from '../lib/abi'
import { celoSepolia } from '@reown/appkit/networks'
import { useMemo } from 'react'

const CounterAddress = '0x1308Bcc49Fd9E4Ef533C0915E6cb3a0A0D16CBf5'

export function App() {
  const { data, isPending, isError, isSuccess, writeContract } = useWriteContract()

  const viewNumber = useReadContract({
    abi: abi,
    address: CounterAddress as `0x${string}`,
    functionName: 'number',
    chainId: celoSepolia.id
  })

  const setNumber = useMemo(() => (newNumber: bigint) => {
    writeContract({
      abi: abi,
      address: CounterAddress as `0x${string}`,
      functionName: 'setNumber',
      args: [newNumber],
      chainId: celoSepolia.id
    })
  }, [writeContract])

  const increment = useMemo(() => () => {
    writeContract({
      abi: abi,
      address: CounterAddress as `0x${string}`,
      functionName: 'increment',
      args: [],
      chainId: celoSepolia.id
    })
  }, [writeContract])

  return { viewNumber, setNumber, increment, data, isPending, isError, isSuccess }
}
