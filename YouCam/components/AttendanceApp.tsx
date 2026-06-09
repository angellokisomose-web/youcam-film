"use client";

import {
  BarChart3,
  CalendarDays,
  Check,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Lock,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  Users
} from "lucide-react";
import type { ReactNode } from "react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Role = "admin" | "user" | "parent" | "child";
type InterfaceId = "first-time" | "student-service" | "school-outreach";

type Child = {
  id: number;
  name: string;
  email: string;
  phone: string;
  campus: string;
  guardian: string;
  guardianPhone: string;
};

type Service = {
  id: number;
  interfaceId: InterfaceId;
  campus: string;
  name: string;
  date: string;
  time: string;
};

type Attendance = {
  childId: number;
  serviceId: number;
};

type AppUser = {
  id: number;
  name: string;
  role: "Admin" | "Service User" | "Support";
  interfaces: InterfaceId[];
  campuses: string[];
};

const interfaces: Record<InterfaceId, { name: string; tone: string }> = {
  "first-time": { name: "First-Time Guests", tone: "New visitors and first registrations" },
  "student-service": { name: "Student Service", tone: "Weekly student service attendance" },
  "school-outreach": { name: "School Outreach", tone: "Campus outreach and school visits" }
};

const campuses = ["Central Campus", "North Campus", "Lakeview Campus"];

const seededChildren: Child[] = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@student.org",
    phone: "555-0108",
    campus: "Central Campus",
    guardian: "Pat Johnson",
    guardianPhone: "555-1108"
  },
  {
    id: 2,
    name: "Mia Kato",
    email: "mia.kato@student.org",
    phone: "555-0183",
    campus: "North Campus",
    guardian: "Grace Kato",
    guardianPhone: "555-2183"
  },
  {
    id: 3,
    name: "Noah Rivera",
    email: "noah.rivera@student.org",
    phone: "555-0144",
    campus: "Lakeview Campus",
    guardian: "Elena Rivera",
    guardianPhone: "555-3144"
  },
  {
    id: 4,
    name: "Ava Mensah",
    email: "ava.mensah@student.org",
    phone: "555-0191",
    campus: "Central Campus",
    guardian: "Kwame Mensah",
    guardianPhone: "555-4191"
  }
];

const seededServices: Service[] = [
  { id: 101, interfaceId: "first-time", campus: "Central Campus", name: "First-Time Check-In", date: "2026-01-11", time: "09:00" },
  { id: 102, interfaceId: "student-service", campus: "Central Campus", name: "Sunday Student Service", date: "2026-02-01", time: "10:30" },
  { id: 103, interfaceId: "school-outreach", campus: "North Campus", name: "North High Outreach", date: "2026-03-18", time: "14:00" },
  { id: 104, interfaceId: "student-service", campus: "Lakeview Campus", name: "Midweek Students", date: "2026-04-22", time: "18:00" },
  { id: 105, interfaceId: "student-service", campus: "Central Campus", name: "Sunday Student Service", date: "2026-06-07", time: "10:30" },
  { id: 106, interfaceId: "school-outreach", campus: "Lakeview Campus", name: "Lakeview School Outreach", date: "2026-09-16", time: "13:30" }
];

const seededAttendance: Attendance[] = [
  { childId: 1, serviceId: 101 },
  { childId: 1, serviceId: 102 },
  { childId: 1, serviceId: 105 },
  { childId: 2, serviceId: 103 },
  { childId: 3, serviceId: 104 },
  { childId: 4, serviceId: 102 },
  { childId: 4, serviceId: 105 }
];

const seededUsers: AppUser[] = [
  {
    id: 1,
    name: "Alex Admin",
    role: "Admin",
    interfaces: ["first-time", "student-service", "school-outreach"],
    campuses
  },
  {
    id: 2,
    name: "Central Service User",
    role: "Service User",
    interfaces: ["student-service"],
    campuses: ["Central Campus"]
  },
  {
    id: 3,
    name: "Outreach Support",
    role: "Support",
    interfaces: ["school-outreach"],
    campuses: ["North Campus", "Lakeview Campus"]
  }
];

export function AttendanceApp() {
  const [role, setRole] = useState<Role>("admin");
  const [activeInterface, setActiveInterface] = useState<InterfaceId>("student-service");
  const [activeCampus, setActiveCampus] = useState(campuses[0]);
  const [children, setChildren] = useState(seededChildren);
  const [services] = useState(seededServices);
  const [attendance, setAttendance] = useState(seededAttendance);
  const [users, setUsers] = useState(seededUsers);
  const [parentLookup, setParentLookup] = useState({ name: "", email: "", phone: "" });
  const [childLookup, setChildLookup] = useState("Alex Johnson");

  const currentUser = role === "user" ? users[1] : role === "admin" ? users[0] : null;
  const visibleInterfaces = currentUser?.interfaces ?? (Object.keys(interfaces) as InterfaceId[]);
  const visibleCampuses = currentUser?.campuses ?? campuses;

  useEffect(() => {
    if (!visibleInterfaces.includes(activeInterface)) {
      setActiveInterface(visibleInterfaces[0]);
    }
    if (!visibleCampuses.includes(activeCampus)) {
      setActiveCampus(visibleCampuses[0]);
    }
  }, [activeCampus, activeInterface, visibleCampuses, visibleInterfaces]);

  const filteredServices = services.filter(
    (service) =>
      service.interfaceId === activeInterface &&
      visibleCampuses.includes(service.campus) &&
      (role === "admin" || service.campus === activeCampus)
  );

  const activeServices = role === "admin" ? filteredServices : filteredServices.filter((service) => service.campus === activeCampus);
  const visibleChildren = children.filter((child) => (role === "admin" ? true : child.campus === activeCampus));

  const totals = useMemo(() => {
    return {
      attendance: attendance.length,
      children: children.length,
      campuses: campuses.length,
      users: users.length
    };
  }, [attendance.length, children.length, users.length]);

  const matchedParentChildren = children.filter((child) => {
    const nameMatch = child.name.toLowerCase().includes(parentLookup.name.trim().toLowerCase());
    const emailMatch = !parentLookup.email || child.email.toLowerCase() === parentLookup.email.trim().toLowerCase();
    const phoneMatch = !parentLookup.phone || child.phone.includes(parentLookup.phone.trim()) || child.guardianPhone.includes(parentLookup.phone.trim());
    return parentLookup.name.trim().length > 1 && nameMatch && emailMatch && phoneMatch;
  });

  const childCard = children.find((child) => child.name.toLowerCase() === childLookup.trim().toLowerCase()) ?? children[0];

  function countAttendance(childId: number) {
    return attendance.filter((entry) => entry.childId === childId).length;
  }

  function serviceHistory(childId: number) {
    return attendance
      .filter((entry) => entry.childId === childId)
      .map((entry) => services.find((service) => service.id === entry.serviceId))
      .filter(Boolean) as Service[];
  }

  function toggleAttendance(childId: number, serviceId: number) {
    const exists = attendance.some((entry) => entry.childId === childId && entry.serviceId === serviceId);
    setAttendance((entries) =>
      exists ? entries.filter((entry) => entry.childId !== childId || entry.serviceId !== serviceId) : [...entries, { childId, serviceId }]
    );
  }

  function addChild(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const child: Child = {
      id: Date.now(),
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      campus: String(form.get("campus") || campuses[0]),
      guardian: String(form.get("guardian") || ""),
      guardianPhone: String(form.get("guardianPhone") || "")
    };
    if (!child.name.trim()) return;
    setChildren((items) => [...items, child]);
    event.currentTarget.reset();
  }

  function addUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const selectedInterfaces = form.getAll("interfaces") as InterfaceId[];
    const selectedCampuses = form.getAll("campuses") as string[];
    const user: AppUser = {
      id: Date.now(),
      name: String(form.get("name") || "New User"),
      role: String(form.get("role") || "Service User") as AppUser["role"],
      interfaces: selectedInterfaces.length ? selectedInterfaces : ["student-service"],
      campuses: selectedCampuses.length ? selectedCampuses : [campuses[0]]
    };
    setUsers((items) => [...items, user]);
    event.currentTarget.reset();
  }

  return (
    <main className="attendance-app">
      <header className="attendance-header">
        <div className="brand-lockup">
          <span className="brand-symbol"><GraduationCap size={24} /></span>
          <div>
            <strong>YouCam Connect</strong>
            <span>Multi-campus service attendance</span>
          </div>
        </div>
        <nav className="role-tabs" aria-label="Role views">
          {(["admin", "user", "parent", "child"] as Role[]).map((item) => (
            <button key={item} className={role === item ? "active" : ""} onClick={() => setRole(item)}>
              {item === "admin" && <ShieldCheck size={16} />}
              {item === "user" && <ClipboardCheck size={16} />}
              {item === "parent" && <Users size={16} />}
              {item === "child" && <GraduationCap size={16} />}
              <span>{item === "child" ? "Student Card" : item}</span>
            </button>
          ))}
        </nav>
      </header>

      <section className="command-band">
        <div>
          <p className="eyebrow">Service Control</p>
          <h1>{role === "admin" ? "Administrator Console" : role === "user" ? "Assigned Attendance" : role === "parent" ? "Parent Lookup" : "Attendance Card"}</h1>
          <p>
            {role === "admin"
              ? "Admins can add children, remove records, manage users, and connect every campus and interface."
              : role === "user"
                ? "Service users can only mark attendance for the campus and interface assigned to them."
                : role === "parent"
                  ? "Parents can search by child name, with email and phone as extra verification."
                  : "Students can view attendance only. No editing controls are available here."}
          </p>
        </div>
        <div className="metric-strip">
          <Metric icon={<Users size={18} />} label="Children" value={totals.children} />
          <Metric icon={<ClipboardCheck size={18} />} label="Check-ins" value={totals.attendance} />
          <Metric icon={<MapPin size={18} />} label="Campuses" value={totals.campuses} />
          <Metric icon={<UserCog size={18} />} label="Users" value={totals.users} />
        </div>
      </section>

      {(role === "admin" || role === "user") && (
        <section className="workspace-grid">
          <aside className="control-panel">
            <PanelTitle icon={<LayoutDashboard size={18} />} title="Interfaces" />
            <div className="interface-list">
              {visibleInterfaces.map((id) => (
                <button key={id} className={activeInterface === id ? "active" : ""} onClick={() => setActiveInterface(id)}>
                  <strong>{interfaces[id].name}</strong>
                  <span>{interfaces[id].tone}</span>
                </button>
              ))}
            </div>
            <PanelTitle icon={<MapPin size={18} />} title="Campuses" />
            <div className="campus-list">
              {visibleCampuses.map((campus) => (
                <button key={campus} className={activeCampus === campus ? "active" : ""} onClick={() => setActiveCampus(campus)}>
                  {campus}
                </button>
              ))}
            </div>
          </aside>

          <section className="attendance-board">
            <div className="board-head">
              <div>
                <p className="eyebrow">{interfaces[activeInterface].name}</p>
                <h2>{activeCampus}</h2>
              </div>
              <span className="permission-chip">{role === "admin" ? "Full access" : "Attendance only"}</span>
            </div>

            <div className="service-row">
              {activeServices.map((service) => (
                <article key={service.id} className="service-card">
                  <CalendarDays size={18} />
                  <strong>{service.name}</strong>
                  <span>{service.date} at {service.time}</span>
                </article>
              ))}
            </div>

            <div className="sheet-table" role="table" aria-label="Attendance sheet">
              <div className="sheet-row sheet-head" role="row">
                <span>Child</span>
                <span>Contact</span>
                <span>Attendance</span>
                <span>Mark Service</span>
              </div>
              {visibleChildren.map((child) => (
                <div className="sheet-row" role="row" key={child.id}>
                  <span>
                    <strong>{child.name}</strong>
                    <small>{child.campus}</small>
                  </span>
                  <span>
                    <strong>{child.phone}</strong>
                    <small>{child.email}</small>
                  </span>
                  <span>
                    <strong>{countAttendance(child.id)} times</strong>
                    <small>All-year service count</small>
                  </span>
                  <span className="check-grid">
                    {activeServices.map((service) => {
                      const checked = attendance.some((entry) => entry.childId === child.id && entry.serviceId === service.id);
                      return (
                        <button key={service.id} className={checked ? "check-button checked" : "check-button"} onClick={() => toggleAttendance(child.id, service.id)}>
                          {checked ? <Check size={16} /> : <Plus size={16} />}
                          <span>{service.date}</span>
                        </button>
                      );
                    })}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </section>
      )}

      {role === "admin" && (
        <section className="admin-grid-panel">
          <form className="management-panel" onSubmit={addChild}>
            <PanelTitle icon={<Plus size={18} />} title="Add Child" />
            <div className="form-grid">
              <label>Child name<input name="name" required placeholder="Full name" /></label>
              <label>Campus<select name="campus">{campuses.map((campus) => <option key={campus}>{campus}</option>)}</select></label>
              <label>Child email<input name="email" type="email" placeholder="student@email.com" /></label>
              <label>Child phone<input name="phone" placeholder="Phone number" /></label>
              <label>Parent name<input name="guardian" placeholder="Parent or guardian" /></label>
              <label>Parent phone<input name="guardianPhone" placeholder="Parent phone" /></label>
            </div>
            <button className="primary-action" type="submit"><Plus size={16} /> Add child</button>
          </form>

          <form className="management-panel" onSubmit={addUser}>
            <PanelTitle icon={<UserCog size={18} />} title="Add User And Access" />
            <div className="form-grid">
              <label>User name<input name="name" required placeholder="Staff name" /></label>
              <label>Role<select name="role"><option>Service User</option><option>Support</option><option>Admin</option></select></label>
            </div>
            <div className="checkbox-cloud">
              {Object.entries(interfaces).map(([id, item]) => (
                <label key={id}><input name="interfaces" type="checkbox" value={id} /> {item.name}</label>
              ))}
            </div>
            <div className="checkbox-cloud">
              {campuses.map((campus) => (
                <label key={campus}><input name="campuses" type="checkbox" value={campus} /> {campus}</label>
              ))}
            </div>
            <button className="primary-action" type="submit"><Plus size={16} /> Add user</button>
          </form>

          <section className="management-panel">
            <PanelTitle icon={<Trash2 size={18} />} title="Children Registry" />
            <div className="registry-list">
              {children.map((child) => (
                <article key={child.id}>
                  <span><strong>{child.name}</strong><small>{child.campus} · {countAttendance(child.id)} visits</small></span>
                  <button onClick={() => setChildren((items) => items.filter((item) => item.id !== child.id))} aria-label={`Remove ${child.name}`}><Trash2 size={16} /></button>
                </article>
              ))}
            </div>
          </section>
        </section>
      )}

      {role === "parent" && (
        <section className="lookup-panel">
          <div className="lookup-form">
            <PanelTitle icon={<Search size={18} />} title="Find Your Child" />
            <label>Child full name<input value={parentLookup.name} onChange={(event) => setParentLookup({ ...parentLookup, name: event.target.value })} placeholder="Required" /></label>
            <label>Student email<input value={parentLookup.email} onChange={(event) => setParentLookup({ ...parentLookup, email: event.target.value })} placeholder="Optional verification" /></label>
            <label>Phone number<input value={parentLookup.phone} onChange={(event) => setParentLookup({ ...parentLookup, phone: event.target.value })} placeholder="Optional verification" /></label>
          </div>
          <div className="result-grid">
            {matchedParentChildren.map((child) => <AttendanceCard key={child.id} child={child} count={countAttendance(child.id)} history={serviceHistory(child.id)} />)}
            {!matchedParentChildren.length && <EmptyState text="Enter at least the child's name to view matching attendance." />}
          </div>
        </section>
      )}

      {role === "child" && (
        <section className="student-card-panel">
          <div className="lookup-form compact">
            <PanelTitle icon={<GraduationCap size={18} />} title="Student Attendance Card" />
            <label>Student name<input value={childLookup} onChange={(event) => setChildLookup(event.target.value)} /></label>
            <span className="locked-note"><Lock size={16} /> Read-only card</span>
          </div>
          <AttendanceCard child={childCard} count={countAttendance(childCard.id)} history={serviceHistory(childCard.id)} />
        </section>
      )}
    </main>
  );
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: number }) {
  return (
    <article>
      {icon}
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function PanelTitle({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="panel-title">
      {icon}
      <h2>{title}</h2>
    </div>
  );
}

function AttendanceCard({ child, count, history }: { child: Child; count: number; history: Service[] }) {
  return (
    <article className="attendance-card">
      <div className="card-topline">
        <span className="avatar">{child.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>
        <span className="permission-chip"><Lock size={14} /> View only</span>
      </div>
      <h2>{child.name}</h2>
      <p>{child.campus} · {child.email || "No email saved"} · {child.phone || "No phone saved"}</p>
      <div className="attendance-total">
        <BarChart3 size={18} />
        <strong>{count}</strong>
        <span>services attended this year</span>
      </div>
      <div className="history-list">
        {history.map((service) => (
          <span key={service.id}>{service.date} · {service.name} · {service.time}</span>
        ))}
      </div>
    </article>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="empty-state">
      <Search size={22} />
      <p>{text}</p>
    </div>
  );
}
