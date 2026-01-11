export async function GET() {
  try {
    const response = await fetch("https://opentdb.com/api.php?amount=15")
    const data = await response.json()

    if (data.response_code !== 0) {
      return Response.json({ error: "Failed to fetch quiz questions" }, { status: 500 })
    }

    return Response.json({ questions: data.results })
  } catch (error) {
    console.error("Quiz API error:", error)
    return Response.json({ error: "Failed to fetch quiz questions" }, { status: 500 })
  }
}
