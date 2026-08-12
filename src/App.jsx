import React, { useState, useMemo } from "react";
import {
  Home as HomeIcon,
  Shirt,
  PlusCircle,
  CalendarDays,
  User,
  Camera,
  ImagePlus,
  Sparkles,
  Heart,
  Undo2,
  Trash2,
  Check,
  X,
  ChevronLeft,
  Footprints,
  ShoppingBag,
  Gem,
  Copy,
  CalendarPlus,
  Pencil,
  Search,
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/*  FITCHECK — MVP prototype                                              */
/*  Design language: "swing tag" — every card is a garment tag: a die-cut */
/*  hole, a stitched dashed border, a mono label. Editorial serif display */
/*  + grotesk UI + mono tag-copy.                                         */
/* ---------------------------------------------------------------------- */

const PantsIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3h12l1 6-2 12h-3l-1.4-9L11 21H8L6 9 4 21H1L3 9z"
      fill={color}
      opacity="0.92"
    />
  </svg>
);

const DressIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M9 2h6l1 4-1.2.8L16 20a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1l1.2-13.2L8 6z"
      fill={color}
      opacity="0.92"
    />
  </svg>
);

const ICONS = {
  Tops: Shirt,
  Jackets: Shirt,
  Bottoms: PantsIcon,
  Dresses: DressIcon,
  Shoes: Footprints,
  Bags: ShoppingBag,
  Accessories: Gem,
};

const CATEGORIES = [
  "Tops",
  "Bottoms",
  "Dresses",
  "Shoes",
  "Bags",
  "Accessories",
  "Jackets",
];

const CREATE_SLOTS = ["Tops", "Bottoms", "Dresses", "Shoes", "Bags", "Accessories"];

const OCCASIONS = ["School", "Casual outing", "Party", "Dinner", "Date", "Vacation", "Just chilling"];
const VIBES = ["Cute", "Casual", "Sporty", "Streetwear", "Classy", "Simple"];

const INITIAL_CLOSET = [
  { id: "c1", name: "White Tee", category: "Tops", color: "#F3EFE4" },
  { id: "c2", name: "Black Turtleneck", category: "Tops", color: "#26242A" },
  { id: "c3", name: "Sage Knit Top", category: "Tops", color: "#8A9678" },
  { id: "c4", name: "Straight Jeans", category: "Bottoms", color: "#4C6690" },
  { id: "c5", name: "Beige Trousers", category: "Bottoms", color: "#C7B291" },
  { id: "c6", name: "Pleated Midi Skirt", category: "Bottoms", color: "#7B6788" },
  { id: "c7", name: "Floral Wrap Dress", category: "Dresses", color: "#BE5A79" },
  { id: "c8", name: "Little Black Dress", category: "Dresses", color: "#211F23" },
  { id: "c9", name: "White Sneakers", category: "Shoes", color: "#EDEAE0" },
  { id: "c10", name: "Black Ankle Boots", category: "Shoes", color: "#2A2620" },
  { id: "c11", name: "Tan Loafers", category: "Shoes", color: "#B98A56" },
  { id: "c12", name: "Woven Tote", category: "Bags", color: "#8C6C47" },
  { id: "c13", name: "Black Crossbody", category: "Bags", color: "#211F1E" },
  { id: "c14", name: "Gold Hoop Earrings", category: "Accessories", color: "#C79A3B" },
  { id: "c15", name: "Silver Pendant", category: "Accessories", color: "#AFB6C0" },
  { id: "c16", name: "Olive Bomber Jacket", category: "Jackets", color: "#5C6B49" },
  { id: "c17", name: "Denim Jacket", category: "Jackets", color: "#3E5C86" },
];

const INITIAL_LOOKS = [
  { id: "l1", name: "Casual Day", occasion: "Casual outing", items: ["c1", "c4", "c9", "c13"] },
  { id: "l2", name: "Dinner", occasion: "Dinner", items: ["c8", "c10", "c15"] },
  { id: "l3", name: "School", occasion: "School", items: ["c2", "c5", "c11", "c12"] },
];

const WEEK = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

/* ---------------------------------------------------------------------- */

function useCloset() {
  const [closet, setCloset] = useState(INITIAL_CLOSET);
  const addItem = (item) => setCloset((c) => [{ ...item, id: "c" + Date.now() }, ...c]);
  return { closet, addItem };
}

/* ---------------------------------------------------------------------- */
/*  Small building blocks                                                 */
/* ---------------------------------------------------------------------- */

function TagHole() {
  return <span className="tag-hole" aria-hidden="true" />;
}

function Swatch({ color, category, size = 44 }) {
  const Icon = ICONS[category] || Shirt;
  return (
    <div
      className="swatch"
      style={{ background: color, width: size, height: size }}
    >
      <Icon size={Math.round(size * 0.46)} color={isLight(color) ? "#26242A" : "#F6F1E7"} />
    </div>
  );
}

function isLight(hex) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 170;
}

function Chip({ active, children, onClick }) {
  return (
    <button className={"chip" + (active ? " chip-active" : "")} onClick={onClick}>
      {children}
    </button>
  );
}

function PrimaryButton({ children, onClick, icon: Icon, style }) {
  return (
    <button className="btn-primary" onClick={onClick} style={style}>
      {Icon && <Icon size={16} strokeWidth={2.4} />}
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, icon: Icon }) {
  return (
    <button className="btn-ghost" onClick={onClick}>
      {Icon && <Icon size={15} strokeWidth={2.2} />}
      {children}
    </button>
  );
}

function ScreenHeader({ title, subtitle, onBack, right }) {
  return (
    <div className="screen-header">
      <div className="screen-header-row">
        {onBack ? (
          <button className="icon-btn" onClick={onBack} aria-label="Back">
            <ChevronLeft size={19} />
          </button>
        ) : (
          <span className="eyebrow">FITCHECK</span>
        )}
        {right}
      </div>
      <h1 className="screen-title">{title}</h1>
      {subtitle && <p className="screen-sub">{subtitle}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  HOME                                                                  */
/* ---------------------------------------------------------------------- */

function HomeScreen({ go, stats }) {
  const actions = [
    { label: "Add Clothes", icon: PlusCircle, screen: "closet-add", tone: "coral" },
    { label: "Create Outfit", icon: Shirt, screen: "create", tone: "ink" },
    { label: "Style Me", icon: Sparkles, screen: "style", tone: "gold" },
    { label: "Outfit Planner", icon: CalendarDays, screen: "planner", tone: "moss" },
    { label: "Saved Looks", icon: Heart, screen: "looks", tone: "coral" },
  ];
  return (
    <div className="screen">
      <div className="home-top">
        <span className="eyebrow">FITCHECK</span>
        <span className="tagline">Build it. See it. Wear it.</span>
      </div>
      <h1 className="home-headline">
        What are we
        <br />
        wearing today? <span className="spark">✦</span>
      </h1>

      <div className="home-grid">
        {actions.map((a) => (
          <button key={a.label} className={`tag-card home-action tone-${a.tone}`} onClick={() => go(a.screen)}>
            <TagHole />
            <a.icon size={20} strokeWidth={2} />
            <span>{a.label}</span>
          </button>
        ))}
      </div>

      <div className="home-stats">
        <div>
          <strong>{stats.closet}</strong>
          <span>Closet</span>
        </div>
        <div className="stitch-v" />
        <div>
          <strong>{stats.looks}</strong>
          <span>Looks</span>
        </div>
        <div className="stitch-v" />
        <div>
          <strong>{stats.planned}</strong>
          <span>Planned</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  CLOSET                                                                 */
/* ---------------------------------------------------------------------- */

function ClosetScreen({ closet, addItem, openAdd, setOpenAdd }) {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? closet : closet.filter((i) => i.category === filter);

  return (
    <div className="screen">
      <ScreenHeader
        title="My Closet"
        subtitle={`${closet.length} items saved`}
        right={
          <button className="icon-btn" onClick={() => setOpenAdd(true)} aria-label="Add clothes">
            <PlusCircle size={19} />
          </button>
        }
      />

      <div className="chip-row">
        {["All", ...CATEGORIES].map((c) => (
          <Chip key={c} active={filter === c} onClick={() => setFilter(c)}>
            {c}
          </Chip>
        ))}
      </div>

      <div className="closet-grid">
        {filtered.map((item) => (
          <div className="tag-card closet-item" key={item.id}>
            <TagHole />
            <Swatch color={item.color} category={item.category} size={56} />
            <div className="closet-item-name">{item.name}</div>
            <div className="closet-item-cat">{item.category}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-note">Nothing here yet — add something to this category.</div>
        )}
      </div>

      {openAdd && <AddClothesModal onClose={() => setOpenAdd(false)} onAdd={addItem} />}
    </div>
  );
}

const SWATCH_CHOICES = ["#E8604C", "#4C6690", "#26242A", "#C79A3B", "#8A9678", "#BE5A79", "#B98A56", "#AFB6C0"];

function AddClothesModal({ onClose, onAdd }) {
  const [step, setStep] = useState("photo"); // photo -> category -> confirm
  const [category, setCategory] = useState(null);
  const [color] = useState(SWATCH_CHOICES[Math.floor(Math.random() * SWATCH_CHOICES.length)]);
  const [name, setName] = useState("");

  const finish = () => {
    onAdd({ name: name.trim() || `New ${category}`, category, color });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet tag-card" onClick={(e) => e.stopPropagation()}>
        <TagHole />
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <X size={17} />
        </button>

        {step === "photo" && (
          <>
            <h3 className="modal-title">Add clothes</h3>
            <p className="modal-sub">Photograph or upload the item.</p>
            <div className="modal-photo-actions">
              <button className="photo-choice" onClick={() => setStep("category")}>
                <Camera size={22} />
                Take Photo
              </button>
              <button className="photo-choice" onClick={() => setStep("category")}>
                <ImagePlus size={22} />
                Upload From Gallery
              </button>
            </div>
          </>
        )}

        {step === "category" && (
          <>
            <h3 className="modal-title">What type of clothing is this?</h3>
            <div className="cat-grid">
              {CATEGORIES.map((c) => {
                const Icon = ICONS[c];
                return (
                  <button
                    key={c}
                    className={"cat-choice" + (category === c ? " cat-choice-active" : "")}
                    onClick={() => setCategory(c)}
                  >
                    <Icon size={17} />
                    {c}
                  </button>
                );
              })}
            </div>
            <PrimaryButton
              style={{ width: "100%", marginTop: 14, opacity: category ? 1 : 0.4 }}
              onClick={() => category && setStep("confirm")}
            >
              Continue
            </PrimaryButton>
          </>
        )}

        {step === "confirm" && (
          <>
            <h3 className="modal-title">Looks good ✂︎</h3>
            <p className="modal-sub">Background removed automatically. Name it and save.</p>
            <div className="confirm-row">
              <Swatch color={color} category={category} size={64} />
              <div className="confirm-fields">
                <input
                  className="text-input"
                  placeholder={`e.g. White ${category}`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <span className="mono-label">CATEGORY · {category}</span>
              </div>
            </div>
            <PrimaryButton style={{ width: "100%", marginTop: 14 }} onClick={finish} icon={Check}>
              Save to Closet
            </PrimaryButton>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  CREATE OUTFIT                                                         */
/* ---------------------------------------------------------------------- */

function CreateOutfitScreen({ closet, saveLook }) {
  const [tab, setTab] = useState("Tops");
  const [selected, setSelected] = useState({});
  const [history, setHistory] = useState([]);
  const [savedFlash, setSavedFlash] = useState(false);

  const pick = (item) => {
    setHistory((h) => [...h, selected]);
    setSelected((s) => {
      const next = { ...s, [item.category]: item };
      if (item.category === "Dresses") {
        delete next["Tops"];
        delete next["Bottoms"];
      }
      if (item.category === "Tops" || item.category === "Bottoms") {
        delete next["Dresses"];
      }
      return next;
    });
  };

  const undo = () => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setSelected(prev);
      return h.slice(0, -1);
    });
  };

  const remove = (cat) => {
    setHistory((h) => [...h, selected]);
    setSelected((s) => {
      const next = { ...s };
      delete next[cat];
      return next;
    });
  };

  const itemsForTab = closet.filter((i) => i.category === tab);
  const pieceCount = Object.keys(selected).length;

  const doSave = () => {
    if (pieceCount === 0) return;
    saveLook({
      name: `Look ${Math.floor(Math.random() * 90 + 10)}`,
      occasion: "Custom",
      items: Object.values(selected).map((i) => i.id),
    });
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1600);
  };

  return (
    <div className="screen">
      <ScreenHeader title="Create Your Look" subtitle="Tap pieces to dress the model." />

      <div className="mannequin-wrap">
        <MannequinSVG />
        {selected["Dresses"] ? (
          <FloatingChip pos="dress" item={selected["Dresses"]} />
        ) : (
          <>
            {selected["Tops"] && <FloatingChip pos="top" item={selected["Tops"]} />}
            {selected["Bottoms"] && <FloatingChip pos="bottom" item={selected["Bottoms"]} />}
          </>
        )}
        {selected["Shoes"] && <FloatingChip pos="shoes" item={selected["Shoes"]} />}
        {selected["Bags"] && <FloatingChip pos="bag" item={selected["Bags"]} />}
        {selected["Accessories"] && <FloatingChip pos="accessory" item={selected["Accessories"]} />}
        {pieceCount === 0 && <div className="mannequin-hint">Pick pieces below to begin</div>}
      </div>

      <div className="chip-row">
        {CREATE_SLOTS.map((c) => (
          <Chip key={c} active={tab === c} onClick={() => setTab(c)}>
            {c}
            {selected[c] && <span className="chip-dot" />}
          </Chip>
        ))}
      </div>

      <div className="picker-strip">
        {itemsForTab.map((item) => (
          <button
            key={item.id}
            className={"picker-item" + (selected[item.category]?.id === item.id ? " picker-item-active" : "")}
            onClick={() => pick(item)}
          >
            <Swatch color={item.color} category={item.category} size={48} />
            <span>{item.name}</span>
          </button>
        ))}
        {itemsForTab.length === 0 && <div className="empty-note">No {tab.toLowerCase()} in your closet yet.</div>}
      </div>

      <div className="create-actions">
        <GhostButton icon={Undo2} onClick={undo}>
          Undo
        </GhostButton>
        <GhostButton icon={Trash2} onClick={() => tab && remove(tab === "Dresses" ? "Dresses" : tab)}>
          Remove
        </GhostButton>
        <PrimaryButton icon={savedFlash ? Check : Heart} onClick={doSave}>
          {savedFlash ? "Saved!" : "Save Look"}
        </PrimaryButton>
      </div>
    </div>
  );
}

function MannequinSVG() {
  return (
    <svg viewBox="0 0 160 260" className="mannequin-svg">
      <ellipse cx="80" cy="26" rx="17" ry="20" fill="var(--stone-dark)" />
      <path
        d="M52 52 Q80 40 108 52 L118 150 Q80 165 42 150 Z"
        fill="var(--stone-dark)"
      />
      <path d="M50 150 L44 250 L62 250 L72 158 Z" fill="var(--stone-dark)" />
      <path d="M110 150 L116 250 L98 250 L88 158 Z" fill="var(--stone-dark)" />
    </svg>
  );
}

function FloatingChip({ pos, item }) {
  return (
    <div className={`float-chip pos-${pos}`}>
      <Swatch color={item.color} category={item.category} size={40} />
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  STYLE ME                                                              */
/* ---------------------------------------------------------------------- */

function StyleMeScreen({ closet, saveLook }) {
  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState(null);
  const [vibe, setVibe] = useState(null);
  const [look, setLook] = useState(null);
  const [savedFlash, setSavedFlash] = useState(false);

  const byCat = (cat) => closet.filter((i) => i.category === cat);

  const generate = () => {
    const useDress = Math.random() > 0.5 && byCat("Dresses").length > 0;
    const pickFrom = (cat) => {
      const opts = byCat(cat);
      return opts.length ? opts[Math.floor(Math.random() * opts.length)] : null;
    };
    const result = [];
    if (useDress) {
      result.push(pickFrom("Dresses"));
    } else {
      result.push(pickFrom("Tops"));
      result.push(pickFrom("Bottoms"));
    }
    result.push(pickFrom("Shoes"));
    result.push(pickFrom("Bags"));
    if (Math.random() > 0.35) result.push(pickFrom("Accessories"));
    setLook(result.filter(Boolean));
    setStep(2);
  };

  const doSave = () => {
    if (!look) return;
    saveLook({ name: `${vibe} ${occasion}`, occasion, items: look.map((i) => i.id) });
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1600);
  };

  return (
    <div className="screen">
      <ScreenHeader
        title="Style Me"
        subtitle="We only recommend what's already in your closet."
        onBack={step > 0 ? () => setStep((s) => s - 1) : null}
      />

      {step === 0 && (
        <>
          <p className="section-label">Where are you going?</p>
          <div className="pick-grid">
            {OCCASIONS.map((o) => (
              <button
                key={o}
                className={"pick-tile" + (occasion === o ? " pick-tile-active" : "")}
                onClick={() => {
                  setOccasion(o);
                  setStep(1);
                }}
              >
                {o}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <p className="section-label">What's your vibe?</p>
          <div className="pick-grid">
            {VIBES.map((v) => (
              <button
                key={v}
                className={"pick-tile" + (vibe === v ? " pick-tile-active" : "")}
                onClick={() => {
                  setVibe(v);
                  generate();
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && look && (
        <>
          <div className="tag-card result-card">
            <TagHole />
            <span className="mono-label">{occasion?.toUpperCase()} · {vibe?.toUpperCase()}</span>
            <h3 className="result-title">Your Look <Sparkles size={16} style={{ display: "inline", verticalAlign: "-2px" }} /></h3>
            <div className="result-list">
              {look.map((item) => (
                <div className="result-row" key={item.id}>
                  <Swatch color={item.color} category={item.category} size={40} />
                  <div>
                    <div className="closet-item-name">{item.name}</div>
                    <div className="closet-item-cat">{item.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="create-actions">
            <GhostButton icon={Sparkles} onClick={generate}>
              Shuffle
            </GhostButton>
            <PrimaryButton icon={savedFlash ? Check : Heart} onClick={doSave}>
              {savedFlash ? "Saved!" : "Save Look"}
            </PrimaryButton>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  PLANNER                                                                */
/* ---------------------------------------------------------------------- */

function PlannerScreen({ looks, planned, setPlanned }) {
  const [activeDay, setActiveDay] = useState("MON");
  const [assigning, setAssigning] = useState(false);
  const assignedLook = planned[activeDay] ? looks.find((l) => l.id === planned[activeDay]) : null;

  return (
    <div className="screen">
      <ScreenHeader title="Outfit Planner" subtitle="AUGUST" />

      <div className="week-row">
        {WEEK.map((d) => {
          const has = !!planned[d];
          return (
            <button
              key={d}
              className={"day-tile" + (activeDay === d ? " day-tile-active" : "")}
              onClick={() => setActiveDay(d)}
            >
              <span className="day-label">{d}</span>
              <span className="day-icon">{has ? "👗" : "·"}</span>
            </button>
          );
        })}
      </div>

      <div className="tag-card planner-detail">
        <TagHole />
        <span className="mono-label">{activeDay}, AUG {WEEK.indexOf(activeDay) + 17}</span>
        {assignedLook ? (
          <>
            <h3 className="result-title">{assignedLook.name}</h3>
            <div className="result-list">
              <PlannedItems look={assignedLook} />
            </div>
            <div className="create-actions">
              <GhostButton icon={Pencil} onClick={() => setAssigning(true)}>
                Change
              </GhostButton>
              <GhostButton
                icon={Trash2}
                onClick={() =>
                  setPlanned((p) => {
                    const next = { ...p };
                    delete next[activeDay];
                    return next;
                  })
                }
              >
                Clear
              </GhostButton>
            </div>
          </>
        ) : (
          <div className="empty-block">
            <p>No outfit planned yet.</p>
            <PrimaryButton icon={CalendarPlus} onClick={() => setAssigning(true)}>
              Plan an outfit
            </PrimaryButton>
          </div>
        )}
      </div>

      {assigning && (
        <div className="modal-backdrop" onClick={() => setAssigning(false)}>
          <div className="modal-sheet tag-card" onClick={(e) => e.stopPropagation()}>
            <TagHole />
            <button className="icon-btn modal-close" onClick={() => setAssigning(false)}>
              <X size={17} />
            </button>
            <h3 className="modal-title">Choose a saved look</h3>
            <div className="looks-pick-list">
              {looks.map((l) => (
                <button
                  key={l.id}
                  className="looks-pick-row"
                  onClick={() => {
                    setPlanned((p) => ({ ...p, [activeDay]: l.id }));
                    setAssigning(false);
                  }}
                >
                  <span>{l.name}</span>
                  <span className="mono-label">{l.occasion}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PlannedItems({ look }) {
  // items are ids referencing closet; resolved via CLOSET context passed down through window fallback not ideal,
  // so this component receives already-hydrated items when available.
  if (!look.hydrated) return null;
  return look.hydrated.map((item) => (
    <div className="result-row" key={item.id}>
      <Swatch color={item.color} category={item.category} size={36} />
      <div className="closet-item-name">{item.name}</div>
    </div>
  ));
}

/* ---------------------------------------------------------------------- */
/*  SAVED LOOKS                                                           */
/* ---------------------------------------------------------------------- */

function LooksScreen({ looks, closet, onDelete, onDuplicate }) {
  const [openId, setOpenId] = useState(null);
  const open = looks.find((l) => l.id === openId);

  const hydrate = (look) => look.items.map((id) => closet.find((c) => c.id === id)).filter(Boolean);

  return (
    <div className="screen">
      <ScreenHeader title="My Looks" subtitle={`${looks.length} saved`} />
      <div className="looks-grid">
        {looks.map((look) => {
          const items = hydrate(look);
          return (
            <button key={look.id} className="tag-card look-card" onClick={() => setOpenId(look.id)}>
              <TagHole />
              <Heart size={14} className="look-heart" />
              <div className="look-swatches">
                {items.slice(0, 4).map((it) => (
                  <span key={it.id} className="look-dot" style={{ background: it.color }} />
                ))}
              </div>
              <div className="closet-item-name">{look.name}</div>
              <div className="closet-item-cat">{look.occasion}</div>
            </button>
          );
        })}
        {looks.length === 0 && <div className="empty-note">No looks saved yet — build one in Create Outfit.</div>}
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpenId(null)}>
          <div className="modal-sheet tag-card" onClick={(e) => e.stopPropagation()}>
            <TagHole />
            <button className="icon-btn modal-close" onClick={() => setOpenId(null)}>
              <X size={17} />
            </button>
            <h3 className="modal-title">{open.name}</h3>
            <span className="mono-label">{open.occasion?.toUpperCase()}</span>
            <div className="result-list" style={{ marginTop: 10 }}>
              {hydrate(open).map((item) => (
                <div className="result-row" key={item.id}>
                  <Swatch color={item.color} category={item.category} size={40} />
                  <div>
                    <div className="closet-item-name">{item.name}</div>
                    <div className="closet-item-cat">{item.category}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="create-actions">
              <GhostButton icon={Copy} onClick={() => onDuplicate(open)}>
                Duplicate
              </GhostButton>
              <GhostButton
                icon={Trash2}
                onClick={() => {
                  onDelete(open.id);
                  setOpenId(null);
                }}
              >
                Delete
              </GhostButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  PROFILE                                                               */
/* ---------------------------------------------------------------------- */

function ProfileScreen({ stats }) {
  return (
    <div className="screen">
      <ScreenHeader title="My Profile" />
      <div className="profile-card">
        <div className="avatar">
          <User size={26} />
        </div>
        <div>
          <div className="profile-name">Amara O.</div>
          <div className="mono-label">@amara.fits</div>
        </div>
      </div>

      <div className="tag-card profile-stats">
        <TagHole />
        <div className="profile-stat-row">
          <span>My Closet</span>
          <strong>{stats.closet} items</strong>
        </div>
        <div className="stitch-h" />
        <div className="profile-stat-row">
          <span>My Looks</span>
          <strong>{stats.looks}</strong>
        </div>
        <div className="stitch-h" />
        <div className="profile-stat-row">
          <span>Planned Outfits</span>
          <strong>{stats.planned}</strong>
        </div>
      </div>

      <GhostButton>Settings ⚙</GhostButton>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  APP SHELL                                                              */
/* ---------------------------------------------------------------------- */

const TABS = [
  { key: "home", label: "Home", icon: HomeIcon },
  { key: "closet", label: "Closet", icon: Shirt },
  { key: "create", label: "Create", icon: PlusCircle },
  { key: "planner", label: "Planner", icon: CalendarDays },
  { key: "profile", label: "Profile", icon: User },
];

export default function App() {
  const { closet, addItem } = useCloset();
  const [looks, setLooks] = useState(INITIAL_LOOKS);
  const [planned, setPlanned] = useState({ MON: "l1" });
  const [screen, setScreen] = useState("home");
  const [openAdd, setOpenAdd] = useState(false);

  const stats = { closet: closet.length, looks: looks.length, planned: Object.keys(planned).length };

  const saveLook = (look) => setLooks((ls) => [{ ...look, id: "l" + Date.now() }, ...ls]);
  const deleteLook = (id) => setLooks((ls) => ls.filter((l) => l.id !== id));
  const duplicateLook = (look) =>
    setLooks((ls) => [{ ...look, id: "l" + Date.now(), name: look.name + " copy" }, ...ls]);

  const plannedWithHydration = useMemo(() => {
    return Object.fromEntries(
      Object.entries(planned).map(([day, lookId]) => [day, lookId])
    );
  }, [planned]);

  const looksHydrated = looks.map((l) => ({
    ...l,
    hydrated: l.items.map((id) => closet.find((c) => c.id === id)).filter(Boolean),
  }));

  const go = (target) => {
    if (target === "closet-add") {
      setScreen("closet");
      setOpenAdd(true);
    } else {
      setScreen(target);
    }
  };

  return (
    <div className="fitcheck-root">
      <style>{CSS}</style>
      <div className="phone">
        <div className="status-bar">
          <span>9:41</span>
          <span className="notch" />
          <span>••• ▮</span>
        </div>

        <div className="phone-content" key={screen}>
          {screen === "home" && <HomeScreen go={go} stats={stats} />}
          {screen === "closet" && (
            <ClosetScreen closet={closet} addItem={addItem} openAdd={openAdd} setOpenAdd={setOpenAdd} />
          )}
          {screen === "create" && <CreateOutfitScreen closet={closet} saveLook={saveLook} />}
          {screen === "style" && <StyleMeScreen closet={closet} saveLook={saveLook} />}
          {screen === "planner" && (
            <PlannerScreen looks={looksHydrated} planned={plannedWithHydration} setPlanned={setPlanned} />
          )}
          {screen === "looks" && (
            <LooksScreen looks={looks} closet={closet} onDelete={deleteLook} onDuplicate={duplicateLook} />
          )}
          {screen === "profile" && <ProfileScreen stats={stats} />}
        </div>

        <div className="bottom-nav">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={"nav-item" + (screen === t.key ? " nav-item-active" : "")}
              onClick={() => setScreen(t.key)}
            >
              <t.icon size={19} strokeWidth={screen === t.key ? 2.4 : 1.8} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  STYLES                                                                 */
/* ---------------------------------------------------------------------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,600&family=Archivo:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');

.fitcheck-root {
  --ink: #211F23;
  --stone-dark: #3A363E;
  --paper: #F6F1E7;
  --canvas: #E7E0D0;
  --coral: #E15B3F;
  --moss: #6E7C55;
  --gold: #C79A3B;
  --line: rgba(33,31,35,0.22);

  font-family: 'Archivo', sans-serif;
  color: var(--ink);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 28px 12px;
  background: radial-gradient(circle at 30% 0%, #efe9db, #ded5bf 70%);
  min-height: 100%;
  box-sizing: border-box;
}
.fitcheck-root *{ box-sizing: border-box; }

.phone {
  width: 380px;
  max-width: 100%;
  height: 760px;
  background: var(--canvas);
  border-radius: 42px;
  border: 6px solid var(--ink);
  box-shadow: 0 30px 60px -20px rgba(33,31,35,0.45), 0 0 0 1px rgba(33,31,35,0.05);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
}

.status-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 22px 6px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.02em;
  color: var(--ink);
  flex-shrink: 0;
}
.status-bar .notch { opacity: 0; }

.phone-content {
  flex: 1;
  overflow-y: auto;
  padding: 6px 20px 18px;
  animation: fadeSlide 0.32s ease;
}
.phone-content::-webkit-scrollbar { width: 0; }

@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.screen { display: flex; flex-direction: column; gap: 14px; }

/* ---- typography ---- */
.eyebrow {
  font-family: 'Fraunces', serif;
  font-weight: 900;
  font-style: italic;
  font-size: 18px;
  letter-spacing: 0.01em;
}
.tagline {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--stone-dark);
  opacity: 0.75;
}
.mono-label {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--stone-dark);
  opacity: 0.8;
}
.screen-title {
  font-family: 'Fraunces', serif;
  font-weight: 700;
  font-size: 26px;
  margin: 2px 0 0;
}
.screen-sub {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 11px;
  color: var(--stone-dark);
  opacity: 0.75;
  margin: 2px 0 0;
}
.section-label {
  font-family: 'Fraunces', serif;
  font-weight: 700;
  font-size: 18px;
  margin: 0;
}

/* ---- home ---- */
.home-top { display: flex; flex-direction: column; gap: 2px; padding-top: 6px; }
.home-headline {
  font-family: 'Fraunces', serif;
  font-weight: 700;
  font-size: 30px;
  line-height: 1.12;
  margin: 4px 0 2px;
}
.spark { color: var(--coral); font-style: italic; }

.home-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.home-action {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 16px 14px;
  font-family: 'Archivo', sans-serif;
  font-weight: 600;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.home-action:nth-child(5) { grid-column: 1 / 3; flex-direction: row; align-items: center; }

.tone-coral svg { color: var(--coral); }
.tone-ink svg { color: var(--ink); }
.tone-gold svg { color: var(--gold); }
.tone-moss svg { color: var(--moss); }

.home-stats {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 4px;
  padding: 14px 10px;
  border-top: 1px dashed var(--line);
}
.home-stats div:not(.stitch-v) { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.home-stats strong { font-family: 'Fraunces', serif; font-size: 18px; }
.home-stats span { font-family: 'IBM Plex Mono', monospace; font-size: 9px; text-transform: uppercase; opacity: 0.7; }
.stitch-v { width: 1px; height: 26px; background: repeating-linear-gradient(180deg, var(--line) 0 4px, transparent 4px 8px); }
.stitch-h { height: 1px; background: repeating-linear-gradient(90deg, var(--line) 0 4px, transparent 4px 8px); margin: 8px 0; }

/* ---- tag card (signature element) ---- */
.tag-card {
  position: relative;
  background: var(--paper);
  border: 1.6px dashed var(--line);
  border-radius: 14px;
  padding: 14px;
}
.tag-hole {
  position: absolute;
  top: -7px;
  left: 14px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--canvas);
  border: 1.6px dashed var(--line);
}

/* ---- header row ---- */
.screen-header { display: flex; flex-direction: column; gap: 2px; padding-top: 4px; }
.screen-header-row { display: flex; align-items: center; justify-content: space-between; }
.icon-btn {
  background: var(--paper);
  border: 1.4px solid var(--ink);
  border-radius: 9px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* ---- chips ---- */
.chip-row { display: flex; gap: 7px; overflow-x: auto; padding: 2px 0 4px; }
.chip-row::-webkit-scrollbar { display: none; }
.chip {
  flex-shrink: 0;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 10.5px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1.3px solid var(--ink);
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}
.chip-active { background: var(--ink); color: var(--paper); }
.chip-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--coral); }

/* ---- buttons ---- */
.btn-primary {
  font-family: 'Archivo', sans-serif;
  font-weight: 700;
  font-size: 13px;
  background: var(--coral);
  color: var(--paper);
  border: none;
  border-radius: 11px;
  padding: 11px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: pointer;
  flex: 1;
}
.btn-primary:active { transform: scale(0.97); }
.btn-ghost {
  font-family: 'Archivo', sans-serif;
  font-weight: 600;
  font-size: 12.5px;
  background: transparent;
  color: var(--ink);
  border: 1.3px dashed var(--line);
  border-radius: 11px;
  padding: 11px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}
.create-actions { display: flex; gap: 8px; }

/* ---- closet ---- */
.closet-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.closet-item { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.swatch { border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.closet-item-name { font-weight: 600; font-size: 12.5px; line-height: 1.2; }
.closet-item-cat { font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; text-transform: uppercase; opacity: 0.6; }
.empty-note { grid-column: 1/3; font-family: 'IBM Plex Mono', monospace; font-size: 11px; opacity: 0.6; padding: 20px 4px; }

/* ---- modal ---- */
.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(33,31,35,0.55);
  display: flex;
  align-items: flex-end;
  z-index: 20;
}
.modal-sheet {
  width: 100%;
  border-radius: 22px 22px 0 0;
  padding: 22px 20px 24px;
  animation: slideUp 0.28s ease;
  max-height: 82%;
  overflow-y: auto;
}
@keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.modal-close { position: absolute; top: 14px; right: 14px; }
.modal-title { font-family: 'Fraunces', serif; font-size: 19px; margin: 4px 0 2px; }
.modal-sub { font-family: 'IBM Plex Mono', monospace; font-size: 11px; opacity: 0.7; margin: 0 0 14px; }
.modal-photo-actions { display: flex; flex-direction: column; gap: 10px; }
.photo-choice {
  display: flex; align-items: center; gap: 10px;
  border: 1.4px dashed var(--line); border-radius: 12px;
  padding: 14px; background: var(--canvas);
  font-weight: 600; font-size: 13px; cursor: pointer;
}
.cat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.cat-choice {
  display: flex; align-items: center; gap: 8px;
  border: 1.3px solid var(--ink); border-radius: 10px;
  padding: 10px 12px; background: transparent; font-size: 12.5px; font-weight: 600; cursor: pointer;
}
.cat-choice-active { background: var(--ink); color: var(--paper); }
.confirm-row { display: flex; gap: 12px; align-items: center; }
.confirm-fields { display: flex; flex-direction: column; gap: 6px; flex: 1; }
.text-input {
  font-family: 'Archivo', sans-serif; font-size: 13px;
  border: 1.3px dashed var(--line); border-radius: 9px;
  padding: 9px 10px; background: var(--canvas); color: var(--ink);
}
.looks-pick-list { display: flex; flex-direction: column; gap: 8px; }
.looks-pick-row {
  display: flex; justify-content: space-between; align-items: center;
  border: 1.3px dashed var(--line); border-radius: 10px;
  padding: 11px 13px; background: var(--canvas); cursor: pointer; font-weight: 600; font-size: 12.5px;
}

/* ---- create outfit ---- */
.mannequin-wrap {
  position: relative;
  background: var(--paper);
  border: 1.6px dashed var(--line);
  border-radius: 16px;
  height: 230px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mannequin-svg { height: 190px; opacity: 0.9; }
.mannequin-hint { position: absolute; bottom: 12px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; opacity: 0.55; }
.float-chip { position: absolute; filter: drop-shadow(0 4px 8px rgba(33,31,35,0.25)); }
.pos-top { top: 46px; left: 50%; transform: translateX(-50%); }
.pos-dress { top: 70px; left: 50%; transform: translateX(-50%); }
.pos-bottom { top: 128px; left: 50%; transform: translateX(-50%); }
.pos-shoes { bottom: 14px; left: 50%; transform: translateX(-50%); }
.pos-bag { top: 100px; right: 30px; }
.pos-accessory { top: 26px; right: 40px; }

.picker-strip { display: flex; gap: 10px; overflow-x: auto; padding: 2px 0 6px; }
.picker-strip::-webkit-scrollbar { display: none; }
.picker-item {
  flex-shrink: 0;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  background: transparent; border: none; cursor: pointer;
  width: 64px;
}
.picker-item span { font-size: 10px; text-align: center; line-height: 1.15; font-weight: 600; }
.picker-item .swatch { border: 2px solid transparent; }
.picker-item-active .swatch { border-color: var(--coral); }

/* ---- style me ---- */
.pick-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
.pick-tile {
  border: 1.3px solid var(--ink); border-radius: 12px;
  padding: 16px 10px; background: transparent; font-weight: 700; font-size: 13px; cursor: pointer;
  font-family: 'Archivo', sans-serif;
}
.pick-tile-active { background: var(--ink); color: var(--paper); }
.result-card { display: flex; flex-direction: column; gap: 8px; }
.result-title { font-family: 'Fraunces', serif; font-size: 20px; margin: 2px 0 4px; }
.result-list { display: flex; flex-direction: column; gap: 10px; }
.result-row { display: flex; align-items: center; gap: 10px; }

/* ---- planner ---- */
.week-row { display: flex; gap: 6px; }
.day-tile {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px;
  border: 1.3px dashed var(--line); border-radius: 12px; padding: 10px 4px;
  background: var(--paper); cursor: pointer;
}
.day-tile-active { border-style: solid; border-color: var(--ink); background: var(--ink); }
.day-tile-active .day-label { color: var(--paper); }
.day-label { font-family: 'IBM Plex Mono', monospace; font-size: 10px; }
.day-icon { font-size: 14px; }
.planner-detail { min-height: 120px; display: flex; flex-direction: column; gap: 8px; }
.empty-block { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; padding: 6px 0; }
.empty-block p { font-family: 'IBM Plex Mono', monospace; font-size: 11px; opacity: 0.65; margin: 0; }

/* ---- saved looks ---- */
.looks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.look-card { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; cursor: pointer; text-align: left; }
.look-heart { position: absolute; top: 12px; right: 12px; color: var(--coral); }
.look-swatches { display: flex; gap: 4px; }
.look-dot { width: 16px; height: 16px; border-radius: 5px; border: 1px solid var(--line); }

/* ---- profile ---- */
.profile-card { display: flex; align-items: center; gap: 12px; padding: 6px 0; }
.avatar {
  width: 52px; height: 52px; border-radius: 50%;
  background: var(--gold); display: flex; align-items: center; justify-content: center; color: var(--ink);
  border: 1.6px dashed var(--line);
}
.profile-name { font-family: 'Fraunces', serif; font-weight: 700; font-size: 16px; }
.profile-stats { display: flex; flex-direction: column; }
.profile-stat-row { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; }

/* ---- bottom nav ---- */
.bottom-nav {
  display: flex;
  border-top: 1.4px dashed var(--line);
  background: var(--paper);
  padding: 8px 6px 14px;
  flex-shrink: 0;
}
.nav-item {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px;
  background: transparent; border: none; cursor: pointer; color: var(--stone-dark); opacity: 0.55;
  padding: 4px 0;
}
.nav-item span { font-family: 'IBM Plex Mono', monospace; font-size: 9px; text-transform: uppercase; letter-spacing: 0.03em; }
.nav-item-active { color: var(--coral); opacity: 1; }

@media (max-width: 420px) {
  .phone { border-radius: 0; height: 100vh; border-width: 0; }
  .fitcheck-root { padding: 0; }
}
`;
