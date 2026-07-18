import { useEffect, useRef, useState } from 'react'

// Small data-fetching hook used by pages. Works with the placeholder
// services which return { data } like axios does.
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const mounted = useRef(true)
  const fnRef = useRef(fetcher)
  fnRef.current = fetcher

  useEffect(() => {
    mounted.current = true
    setLoading(true)
    setError(null)
    fnRef
      .current()
      .then((res) => {
        if (!mounted.current) return
        setData(res.data)
      })
      .catch((err) => {
        if (!mounted.current) return
        setError(err)
      })
      .finally(() => {
        if (!mounted.current) return
        setLoading(false)
      })
    return () => {
      mounted.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, error, loading, setData }
}
