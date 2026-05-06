const isoTimeFormat = (time) => {
  const date = new Date(time)
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  })
}

export default isoTimeFormat