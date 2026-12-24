import { useEffect, useRef, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"
import api, { getError } from "../api"

const Chat = () => {
  const [chats, setChats] = useState([])
  const [search, setSearch] = useState("")
  const [params, setParams] = useSearchParams()
  const [activeId, setActiveId] = useState(params.get("chat"))
  const [messages, setMessages] = useState([])
  const [text, setText] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const bottom = useRef(null)
  const navigate = useNavigate()

  // 401 aaye to login page par bhej do
  const handleError = (err) => {
    if (err.response?.status === 401) return navigate("/")
    setError(getError(err))
  }

  const loadChats = async () => {
    try {
      const res = await api.get("/conversations", { params: { search } })
      setChats(res.data.data)
    } catch (err) {
      handleError(err)
    }
  }

  useEffect(() => { loadChats() }, [search])
  useEffect(() => { bottom.current?.scrollIntoView() }, [messages, busy])

  const openChat = async (id) => {
    setError("")
    setActiveId(id)
    setMessages([])
    if (!id) return
    try {
      const res = await api.get(`/messages/${id}`)
      setMessages(res.data.data)
    } catch (err) {
      setActiveId(null) // ghalat ya delete hui chat id
      handleError(err)
    }
  }

  // reload par URL wali chat dobara kholo
  useEffect(() => {
    if (activeId) openChat(activeId)
  }, [])

  // chat badle to URL bhi update karo
  useEffect(() => {
    setParams(activeId ? { chat: activeId } : {}, { replace: true })
  }, [activeId])

  const deleteChat = async (id) => {
    if (!window.confirm("Delete this chat?")) return
    try {
      await api.delete(`/conversations/${id}`)
      if (id === activeId) openChat(null)
      loadChats()
    } catch (err) {
      handleError(err)
    }
  }

  const send = async (e) => {
    e.preventDefault()
    const content = text.trim()
    if (!content || busy) return
    setBusy(true)
    setError("")
    setText("")
    try {
      let id = activeId
      if (!id) {
        const res = await api.post("/conversations")
        id = res.data.data._id
        setActiveId(id)
      }
      setMessages((old) => [...old, { _id: "temp", role: "user", content }])
      const { data } = await api.post(`/messages/${id}`, { content })
      setMessages((old) => [
        ...old.filter((m) => m._id !== "temp"),
        data.data.usermessage,
        data.data.reply
      ])
    } catch (err) {
      setText(content)
      handleError(err)
    } finally {
      setBusy(false)
      loadChats()
    }
  }

  const logout = async () => {
    try {
      await api.post("/logout")
      navigate("/")
    } catch (err) {
      handleError(err)
    }
  }

  return (
    <div className="layout">
      <aside>
        <button className="primary" disabled={busy} onClick={() => openChat(null)}>New chat</button>
        <input placeholder="Search chats" value={search} onChange={(e) => setSearch(e.target.value)} />
        <ul>
          {chats.map((chat) => (
            <li key={chat._id} className={chat._id === activeId ? "active" : ""}>
              <button className="title" disabled={busy} onClick={() => openChat(chat._id)}>{chat.title}</button>
              <button disabled={busy} aria-label={`Delete ${chat.title}`} onClick={() => deleteChat(chat._id)}>✕</button>
            </li>
          ))}
          {!chats.length && <li>No chats found</li>}
        </ul>
        <button onClick={logout}>Log out</button>
      </aside>

      <section>
        <div className="messages">
          {!messages.length && !busy && <h2>Ask anything to start a chat</h2>}
          {messages.map((m) => (
            <div key={m._id} className={`msg ${m.role}`}>
              {m.role === "assistant"
                ? <Markdown remarkPlugins={[remarkGfm]}>{m.content}</Markdown>
                : m.content}
            </div>
          ))}
          {busy && <div className="msg assistant">Thinking…</div>}
          <div ref={bottom} />
        </div>
        {error && <p className="error">{error}</p>}
        <form onSubmit={send}>
          <input placeholder="Type a message" value={text} onChange={(e) => setText(e.target.value)} />
          <button className="primary" disabled={busy || !text.trim()}>Send</button>
        </form>
      </section>
    </div>
  )
}

export default Chat