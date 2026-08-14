import { useMemo, useState } from "react";
import { Bell, CheckSquare, ChevronRight, Ellipsis, Folder, Plus, RefreshCw, Search, Sun, Users, X } from "lucide-react";

const tasksSeed = [
  { id: "SZ-184", clientId: "1842", name: "Алина Валеева", lead: "Горячий", title: "Подтвердить пробное занятие", project: "Новые ученики", assignee: "Мария", due: "Сегодня, 12:30", status: "В работе", tone: "work", paid: true },
  { id: "SZ-179", clientId: "1760", name: "София Нургалиева", lead: "Горячий", title: "Согласовать группу HIP-HOP", project: "Новые ученики", assignee: "Дарья", due: "Сегодня, 16:00", status: "Черновик", tone: "draft", paid: false },
  { id: "SZ-172", clientId: "1688", name: "Арина Фаттахова", lead: "Холодный", title: "Уточнить заполнение формы", project: "Возврат клиентов", assignee: "Мария", due: "Вчера, 18:00", status: "Просрочена", tone: "overdue", paid: false },
  { id: "SZ-168", clientId: "1541", name: "Тимур Хуснутдинов", lead: "Горячий", title: "Проверить первую оплату", project: "Оплаты", assignee: "Ильназ", due: "15 авг., 11:00", status: "В работе", tone: "work", paid: true },
  { id: "SZ-161", clientId: "1493", name: "Ева Шайдуллина", lead: "Холодный", title: "Повторное касание", project: "Возврат клиентов", assignee: "Дарья", due: "16 авг., 14:00", status: "Отложена", tone: "draft", paid: false },
];

const nav = [["Сегодня", "sun"], ["Задачи", "check"], ["Проекты", "folder"], ["Клиенты", "users"]];

function Icon({ name, size = 18 }) {
  const icons = { sun: Sun, check: CheckSquare, folder: Folder, users: Users, search: Search, bell: Bell, plus: Plus, arrow: ChevronRight, sync: RefreshCw, close: X, more: Ellipsis };
  const Component = icons[name];
  return <Component className="icon" size={size} strokeWidth={1.8} aria-hidden="true"/>;
}

function Avatar({ name }) {
  return <span className="avatar" aria-label={name}>{name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>;
}

function Header({ onCreate, onNotifications }) {
  return <header className="header"><div className="header-inner">
    <div className="brand"><img src="/logo.svg" alt="Школа танцев ШАНС"/><span>Проекты и задачи</span></div>
    <label className="global-search"><Icon name="search"/><input aria-label="Поиск" placeholder="Поиск по задачам и клиентам"/><kbd>Ctrl K</kbd></label>
    <div className="header-actions"><button className="icon-button light" onClick={onNotifications} aria-label="Уведомления"><Icon name="bell"/></button><button className="create-button" onClick={onCreate}><Icon name="plus" size={17}/>Новая задача</button><button className="profile-button"><Avatar name="Анна Захарова"/><span><b>Анна</b><small>Администратор</small></span></button></div>
  </div></header>;
}

function Sidebar({ active, setActive }) {
  return <aside className="sidebar"><nav aria-label="Основная навигация">{nav.map(([label, icon]) => <button key={label} className={active === label ? "active" : ""} onClick={() => setActive(label)}><Icon name={icon}/><span>{label}</span></button>)}</nav><div className="sidebar-divider"/><div className="side-projects"><p>Проекты</p>{["Новые ученики", "Оплаты", "Возврат клиентов"].map((item) => <button key={item} onClick={() => setActive("Проекты")}><span>{item}</span></button>)}</div><div className="connection"><span><b>shansdance.ru</b><small>Требуется доступ к API</small></span></div></aside>;
}

function PageTitle({ eyebrow, title, text, action }) { return <div className="page-title"><div>{eyebrow && <span>{eyebrow}</span>}<h1>{title}</h1>{text && <p>{text}</p>}</div>{action}</div>; }
function Status({ task }) { return <span className={`status ${task.tone}`}>{task.status}</span>; }

function TaskRow({ task, onOpen }) {
  return <button className="task-row" onClick={() => onOpen(task)}><span className="task-copy"><strong>{task.title}</strong><small><b>#{task.clientId}</b> · {task.name} · {task.project}</small></span><span className="assignee"><Avatar name={task.assignee}/><span>{task.assignee}</span></span><time className={task.tone === "overdue" ? "late" : ""}>{task.due}</time><Status task={task}/><Icon name="arrow" size={16}/></button>;
}

function Today({ tasks, onOpen, setActive }) {
  const urgent = tasks.filter((task) => task.due.includes("Сегодня") || task.tone === "overdue");
  return <><PageTitle eyebrow="Пятница, 14 августа" title="Сегодня"/><section className="work-surface"><div className="surface-heading"><div><h2>Задачи на сегодня</h2><p>{urgent.length} задачи</p></div><button className="text-link" onClick={() => setActive("Задачи")}>Все задачи</button></div><div className="task-list">{urgent.map((task) => <TaskRow key={task.id} task={task} onOpen={onOpen}/>)}</div></section><section className="quiet-note"><div><strong>Запрос на перенос срока</strong><p>Дарья просит перенести задачу по Софии Нургалиевой на 17 августа.</p></div><button onClick={() => onOpen(tasks[1])}>Рассмотреть</button></section></>;
}

function Tasks({ tasks, onOpen }) {
  const [filter, setFilter] = useState("Все"); const [query, setQuery] = useState(""); const filters = ["Все", "Сегодня", "Просрочено", "Черновики"];
  const visible = useMemo(() => tasks.filter((task) => { const matchesFilter = filter === "Все" || (filter === "Сегодня" && task.due.includes("Сегодня")) || (filter === "Просрочено" && task.tone === "overdue") || (filter === "Черновики" && task.tone === "draft"); return matchesFilter && `${task.title} ${task.name} ${task.clientId} ${task.project}`.toLowerCase().includes(query.toLowerCase()); }), [tasks, filter, query]);
  return <><PageTitle title="Задачи" text="Работа команды по клиентам, срокам и проектам."/><section className="work-surface list-page"><div className="list-tools"><div className="tabs">{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><label className="list-search"><Icon name="search" size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти"/></label></div><div className="table-labels"><span>Задача</span><span>Исполнитель</span><span>Срок</span><span>Статус</span><span/></div><div className="task-list">{visible.map((task) => <TaskRow key={task.id} task={task} onOpen={onOpen}/>)}</div>{!visible.length && <div className="empty"><strong>Задач не найдено</strong><span>Измените фильтр или поисковый запрос.</span></div>}</section></>;
}

function Projects({ tasks, onOpen }) {
  const projects = [{ name: "Новые ученики", description: "От заявки до первого занятия", progress: 75, count: "24 из 32", owner: "Анна Захарова" }, { name: "Оплаты", description: "Контроль первых и повторных оплат", progress: 82, count: "18 из 22", owner: "Ильназ Габдрахманов" }, { name: "Возврат клиентов", description: "Повторные контакты с учениками", progress: 53, count: "9 из 17", owner: "Дарья Хайруллина" }];
  return <><PageTitle title="Проекты" text="Цели и связанные с ними задачи." action={<button className="secondary-button"><Icon name="plus" size={16}/>Новый проект</button>}/><section className="work-surface projects-list">{projects.map((project, index) => <article className="project-row" key={project.name}><div className="project-info"><h2>{project.name}</h2><p>{project.description}</p><div className="progress"><i style={{width: `${project.progress}%`}}/></div></div><div className="project-owner"><span>Куратор</span><b>{project.owner}</b></div><div className="project-count"><strong>{project.count}</strong><span>задач выполнено</span></div><button className="round-arrow" onClick={() => onOpen(tasks[index === 1 ? 3 : index])}><Icon name="arrow"/></button></article>)}</section></>;
}

function Clients({ onSync, syncLabel }) {
  const clients = [["1842", "Алина Валеева", "Горячий", "Оплачено"], ["1760", "София Нургалиева", "Горячий", "Ожидает"], ["1688", "Арина Фаттахова", "Холодный", "Нет оплаты"], ["1541", "Тимур Хуснутдинов", "Горячий", "Оплачено"], ["1493", "Ева Шайдуллина", "Холодный", "Нет оплаты"]];
  return <><PageTitle title="Клиенты" text="Данные для постановки задач из shansdance.ru." action={<button className="secondary-button" onClick={onSync}><Icon name="sync" size={16}/>Обновить</button>}/><div className="api-notice"><span><strong>Демо-режим.</strong> Для живых данных нужен доступ клиента.</span><time>{syncLabel}</time></div><section className="work-surface clients-list"><div className="client-labels"><span>Клиент</span><span>Статус</span><span>Оплата</span><span/></div>{clients.map(([id, name, lead, payment]) => <div className="client-row" key={id}><span className="client-name"><Avatar name={name}/><span><strong>{name}</strong><small>#{id}</small></span></span><span className="lead">{lead}</span><span>{payment}</span><button>Создать задачу <Icon name="arrow" size={15}/></button></div>)}</section></>;
}

function TaskDrawer({ task, onClose }) {
  const [tab, setTab] = useState("Описание"); const [items, setItems] = useState([{label: "Проверить данные анкеты", done: true}, {label: "Связаться с клиентом", done: true}, {label: "Подтвердить время занятия", done: false}, {label: "Отправить памятку", done: false}]); if (!task) return null;
  return <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><aside className="drawer"><header className="drawer-header"><div><span>{task.project} · {task.id}</span><h2>{task.title}</h2><p>#{task.clientId} · {task.name}</p></div><button className="icon-button" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button></header><div className="drawer-state"><Status task={task}/><button><Icon name="more" size={18}/>Действия</button></div><nav className="drawer-tabs">{["Описание", "Комментарии", "История"].map((item) => <button className={tab === item ? "active" : ""} key={item} onClick={() => setTab(item)}>{item}</button>)}</nav><div className="drawer-body">
    {tab === "Описание" && <><p className="description">Связаться с клиентом, уточнить готовность и зафиксировать результат разговора. Информация о клиенте подставляется из базы школы.</p><dl className="details"><div><dt>Исполнитель</dt><dd><Avatar name={task.assignee}/>{task.assignee}</dd></div><div><dt>Дедлайн</dt><dd className={task.tone === "overdue" ? "danger" : ""}>{task.due}</dd></div><div><dt>Куратор</dt><dd>Анна Захарова</dd></div><div><dt>Проект</dt><dd>{task.project}</dd></div></dl><section className="checklist"><div><h3>Подзадачи</h3><span>{items.filter((item) => item.done).length}/{items.length}</span></div>{items.map((item, index) => <label key={item.label}><input type="checkbox" checked={item.done} onChange={() => setItems((old) => old.map((entry, i) => i === index ? {...entry, done: !entry.done} : entry))}/><span>{item.label}</span></label>)}</section><a className="client-link" href="#client" onClick={(event) => event.preventDefault()}><span><small>Клиент из shansdance.ru</small><strong>#{task.clientId} · {task.name}</strong></span><Icon name="arrow"/></a></>}
    {tab === "Комментарии" && <Comments/>}{tab === "История" && <div className="history"><p><time>Сегодня, 10:28</time><span>Мария изменила статус на «В работе»</span></p><p><time>Сегодня, 09:04</time><span>Анна создала задачу</span></p></div>}
    </div><footer className="drawer-footer"><button className="secondary-button">Перенести срок</button><button className="create-button">Завершить задачу</button></footer></aside></div>;
}

function Comments() {
  const [value, setValue] = useState(""); const [comments, setComments] = useState([{name: "Анна Захарова", text: "Мария, пожалуйста, отметь результат звонка.", time: "10:12"}, {name: "Мария Сафина", text: "Клиент подтвердил, ждём уточнение по времени.", time: "10:28"}]);
  const submit = () => { if (value.trim()) { setComments([...comments, {name: "Анна Захарова", text: value.trim(), time: "сейчас"}]); setValue(""); } };
  return <div className="comments">{comments.map((comment, index) => <article key={index}><Avatar name={comment.name}/><div><p><strong>{comment.name}</strong><time>{comment.time}</time></p><span>{comment.text}</span></div></article>)}<div className="compose"><textarea placeholder="Написать комментарий" value={value} onChange={(event) => setValue(event.target.value)}/><button onClick={submit}>Отправить</button></div></div>;
}

function CreateModal({ onClose, onAdd }) {
  const [client, setClient] = useState("Алина Валеева"); const [title, setTitle] = useState("Подтвердить пробное занятие"); const save = (event) => { event.preventDefault(); onAdd({ id: `SZ-${190 + Math.floor(Math.random() * 9)}`, clientId: "1842", name: client, lead: "Горячий", title, project: "Новые ученики", assignee: "Мария", due: "Сегодня, 18:00", status: "Черновик", tone: "draft", paid: false }); };
  return <div className="overlay modal-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><form className="modal" onSubmit={save}><header><div><span>Новая задача</span><h2>Что нужно сделать?</h2></div><button type="button" className="icon-button" onClick={onClose}><Icon name="close"/></button></header><label>Клиент<input value={client} onChange={(event) => setClient(event.target.value)} required/></label><label>Задача<input value={title} onChange={(event) => setTitle(event.target.value)} required/></label><div className="form-row"><label>Исполнитель<select defaultValue="Мария"><option>Мария</option><option>Дарья</option><option>Ильназ</option></select></label><label>Срок<input type="datetime-local" defaultValue="2026-08-14T18:00"/></label></div><footer><button type="button" onClick={onClose}>Отмена</button><button className="create-button" type="submit">Создать задачу</button></footer></form></div>;
}

function Notifications({ onClose }) { return <div className="notifications"><header><h3>Уведомления</h3><button onClick={onClose}><Icon name="close" size={17}/></button></header><button><span><strong>Запрос на перенос</strong><small>Дарья · 5 минут назад</small></span></button><button><span><strong>Задача просрочена</strong><small>Арина Фаттахова · 1 час назад</small></span></button></div>; }

export function App() {
  const [active, setActive] = useState("Сегодня"); const [tasks, setTasks] = useState(tasksSeed); const [selected, setSelected] = useState(null); const [creating, setCreating] = useState(false); const [notifications, setNotifications] = useState(false); const [toast, setToast] = useState(""); const [syncLabel, setSyncLabel] = useState("Демо-данные · 14 августа");
  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(""), 2600); }; const addTask = (task) => { setTasks([task, ...tasks]); setCreating(false); setActive("Задачи"); notify("Задача создана"); }; const sync = () => { setSyncLabel("Доступ к API не настроен"); notify("Для синхронизации нужен доступ клиента"); };
  return <div className="app"><Header onCreate={() => setCreating(true)} onNotifications={() => setNotifications(!notifications)}/><div className="layout"><Sidebar active={active} setActive={setActive}/><main className="content">{active === "Сегодня" && <Today tasks={tasks} onOpen={setSelected} setActive={setActive}/>} {active === "Задачи" && <Tasks tasks={tasks} onOpen={setSelected}/>} {active === "Проекты" && <Projects tasks={tasks} onOpen={setSelected}/>} {active === "Клиенты" && <Clients onSync={sync} syncLabel={syncLabel}/>}</main></div><nav className="mobile-nav">{nav.map(([label, icon]) => <button key={label} className={active === label ? "active" : ""} onClick={() => setActive(label)}><Icon name={icon}/><span>{label}</span></button>)}</nav>{selected && <TaskDrawer task={selected} onClose={() => setSelected(null)}/>} {creating && <CreateModal onClose={() => setCreating(false)} onAdd={addTask}/>} {notifications && <Notifications onClose={() => setNotifications(false)}/>} {toast && <div className="toast">{toast}</div>}</div>;
}
