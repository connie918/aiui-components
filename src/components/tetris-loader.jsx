"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./tetris-loader.css";

const cn = (...values) => values.filter(Boolean).join(" ");

const SHAPES = [
  {
    id: 1,
    rot: [
      [[0, 1], [1, 1], [2, 1], [3, 1]],
      [[2, 0], [2, 1], [2, 2], [2, 3]],
    ],
  },
  { id: 2, rot: [[[0, 0], [1, 0], [0, 1], [1, 1]]] },
  {
    id: 3,
    rot: [
      [[1, 0], [0, 1], [1, 1], [2, 1]],
      [[1, 0], [1, 1], [2, 1], [1, 2]],
      [[0, 1], [1, 1], [2, 1], [1, 2]],
      [[1, 0], [0, 1], [1, 1], [1, 2]],
    ],
  },
  {
    id: 4,
    rot: [
      [[1, 0], [2, 0], [0, 1], [1, 1]],
      [[0, 0], [0, 1], [1, 1], [1, 2]],
    ],
  },
  {
    id: 5,
    rot: [
      [[0, 0], [1, 0], [1, 1], [2, 1]],
      [[1, 0], [0, 1], [1, 1], [0, 2]],
    ],
  },
  {
    id: 6,
    rot: [
      [[0, 0], [0, 1], [1, 1], [2, 1]],
      [[1, 0], [2, 0], [1, 1], [1, 2]],
      [[0, 1], [1, 1], [2, 1], [2, 2]],
      [[1, 0], [1, 1], [0, 2], [1, 2]],
    ],
  },
  {
    id: 7,
    rot: [
      [[2, 0], [0, 1], [1, 1], [2, 1]],
      [[1, 0], [1, 1], [1, 2], [2, 2]],
      [[0, 1], [1, 1], [2, 1], [0, 2]],
      [[0, 0], [1, 0], [1, 1], [1, 2]],
    ],
  },
];

const PIECES = SHAPES.map(({ id, rot }) => ({
  id,
  rot: rot.map((cells) => {
    const left = Math.min(...cells.map((cell) => cell[0]));
    const top = Math.min(...cells.map((cell) => cell[1]));
    return cells.map(([x, y]) => [x - left, y - top]);
  }),
}));

function hits(board, cells, offsetX, offsetY, width, height) {
  for (const [cellX, cellY] of cells) {
    const x = offsetX + cellX;
    const y = offsetY + cellY;
    if (x < 0 || x >= width || y >= height) return true;
    if (y >= 0 && board[y * width + x]) return true;
  }
  return false;
}

function fall(board, cells, offsetX, startY, width, height) {
  let y = startY;
  while (!hits(board, cells, offsetX, y + 1, width, height)) y += 1;
  return y;
}

function stamp(board, cells, offsetX, offsetY, id, width) {
  const next = [...board];
  for (const [cellX, cellY] of cells) {
    const y = offsetY + cellY;
    if (y >= 0) next[y * width + offsetX + cellX] = id;
  }
  return next;
}

function fullRows(board, width, height) {
  const rows = [];
  for (let row = 0; row < height; row += 1) {
    let full = true;
    for (let column = 0; column < width; column += 1) {
      if (!board[row * width + column]) {
        full = false;
        break;
      }
    }
    if (full) rows.push(row);
  }
  return rows;
}

function collapse(board, rows, width, height) {
  const rowSet = new Set(rows);
  const kept = [];
  for (let row = 0; row < height; row += 1) {
    if (!rowSet.has(row)) kept.push(board.slice(row * width, row * width + width));
  }
  const next = new Array((height - kept.length) * width).fill(0);
  for (const row of kept) next.push(...row);
  return next;
}

function rate(board, lines, width, height) {
  const heights = [];
  let holes = 0;

  for (let column = 0; column < width; column += 1) {
    let top = height;
    for (let row = 0; row < height; row += 1) {
      if (board[row * width + column]) {
        top = row;
        break;
      }
    }
    heights.push(height - top);
    for (let row = top + 1; row < height; row += 1) {
      if (!board[row * width + column]) holes += 1;
    }
  }

  let stack = 0;
  let bumps = 0;
  for (let column = 0; column < width; column += 1) {
    stack += heights[column];
    if (column) bumps += Math.abs(heights[column] - heights[column - 1]);
  }

  return -0.51 * stack + 0.76 * lines - 0.36 * holes - 0.18 * bumps;
}

function moves(board, piece, width, height) {
  const output = [];

  for (let rotation = 0; rotation < piece.rot.length; rotation += 1) {
    const cells = piece.rot[rotation];
    const span = Math.max(...cells.map((cell) => cell[0]));
    for (let x = 0; x + span < width; x += 1) {
      const y = fall(board, cells, x, -4, width, height);
      const landed = stamp(board, cells, x, y, piece.id, width);
      const lines = fullRows(landed, width, height);
      output.push({
        rot: rotation,
        x,
        y,
        value: rate(collapse(landed, lines, width, height), lines.length, width, height),
      });
    }
  }

  return output.sort((a, b) => b.value - a.value);
}

function bag() {
  const order = [0, 1, 2, 3, 4, 5, 6];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const next = (Math.random() * (index + 1)) | 0;
    [order[index], order[next]] = [order[next], order[index]];
  }
  return order;
}

export function generateTetrisFrames(width, height) {
  const cellCount = width * height;
  const frames = [];
  let board = new Array(cellCount).fill(0);
  let queue = [];
  let placed = 0;
  let alive = true;

  while (alive && placed < 60 && frames.length < 900) {
    if (!queue.length) queue = bag();
    const piece = PIECES[queue.shift()];
    const spots = moves(board, piece, width, height);
    if (!spots.length) break;

    const slip = Math.max(0, placed - 10) * 0.06;
    const spotIndex = Math.random() < slip
      ? Math.min(spots.length - 1, 1 + ((Math.random() * 2) | 0))
      : 0;
    const spot = spots[spotIndex];
    const shape = piece.rot[spot.rot];
    const tall = Math.max(...shape.map((cell) => cell[1])) + 1;

    for (let y = -tall; y <= spot.y; y += 1) {
      if (y + tall > 0) frames.push(stamp(board, shape, spot.x, y, piece.id, width));
    }

    board = stamp(board, shape, spot.x, spot.y, piece.id, width);
    if (shape.some(([, cellY]) => spot.y + cellY < 0)) alive = false;

    const rows = fullRows(board, width, height);
    if (rows.length) {
      const flash = [...board];
      for (const row of rows) {
        for (let column = 0; column < width; column += 1) flash[row * width + column] = 8;
      }
      frames.push(flash, [...board], flash);
      board = collapse(board, rows, width, height);
      frames.push([...board], [...board]);
    }

    placed += 1;
  }

  const flood = [...board];
  for (let row = height - 1; row >= 0; row -= 1) {
    for (let column = 0; column < width; column += 1) flood[row * width + column] = 9;
    frames.push([...flood]);
  }

  const empty = new Array(cellCount).fill(0);
  frames.push([...flood], empty, [...flood], empty, empty);
  return frames;
}

const PALETTE = [
  "var(--tetris-1, oklch(0.797 0.134 211.5))",
  "var(--tetris-2, oklch(0.861 0.173 91.9))",
  "var(--tetris-3, oklch(0.709 0.159 293.5))",
  "var(--tetris-4, oklch(0.800 0.182 151.7))",
  "var(--tetris-5, oklch(0.711 0.166 22.2))",
  "var(--tetris-6, oklch(0.714 0.143 254.6))",
  "var(--tetris-7, oklch(0.758 0.159 55.9))",
];

const size = (value) => (typeof value === "number" ? `${value}px` : value);

function normalizeDimension(value, minimum, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(minimum, Math.round(number)) : fallback;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();

    if (query.addEventListener) {
      query.addEventListener("change", read);
      return () => query.removeEventListener("change", read);
    }

    query.addListener(read);
    return () => query.removeListener(read);
  }, []);

  return reduced;
}

export function TetrisLoader({
  columns = 8,
  rows = 16,
  cellSize = 6,
  gap = 2,
  speed = 40,
  playing = true,
  loop = true,
  onComplete,
  label = "Loading",
  colors = PALETTE,
  flashColor = "var(--tetris-flash, var(--foreground, currentColor))",
  deadColor = "var(--tetris-dead, color-mix(in oklab, var(--foreground, currentColor) 45%, transparent))",
  dotClassName,
  className,
  style,
  ...props
}) {
  const width = normalizeDimension(columns, 4, 8);
  const height = normalizeDimension(rows, 6, 16);
  const frameDuration = Math.max(16, Number(speed) || 40);
  const gridRef = useRef(null);
  const frame = useRef(0);
  const completeRef = useRef(onComplete);
  const reduced = useReducedMotion();
  const [round, setRound] = useState(0);
  const [game, setGame] = useState(null);

  completeRef.current = onComplete;

  useEffect(() => {
    setGame(generateTetrisFrames(width, height));
    frame.current = 0;
  }, [width, height, round]);

  const paint = useCallback((cells, index) => {
    const board = game?.[index];
    if (!board) return;

    cells.forEach((cell, cellIndex) => {
      const value = board[cellIndex] ?? 0;
      cell.style.backgroundColor = value ? `var(--tetris-cell-${value})` : "";
    });
  }, [game]);

  useEffect(() => {
    if (!game || !gridRef.current) return undefined;
    const cells = Array.from(gridRef.current.children);

    if (frame.current >= game.length) frame.current = 0;
    if (reduced) {
      paint(cells, Math.floor(game.length * 0.55));
      return undefined;
    }

    paint(cells, frame.current);
    if (!playing) return undefined;

    let request = 0;
    let last = performance.now();
    let owed = 0;

    const tick = (now) => {
      owed += now - last;
      last = now;
      if (owed > frameDuration * 4) owed = frameDuration;

      let ended = false;
      while (owed >= frameDuration) {
        owed -= frameDuration;
        frame.current += 1;
        if (frame.current >= game.length) {
          ended = true;
          break;
        }
      }

      paint(cells, Math.min(frame.current, game.length - 1));
      if (!ended) {
        request = requestAnimationFrame(tick);
        return;
      }

      completeRef.current?.();
      if (loop) setRound((current) => current + 1);
      else frame.current = game.length - 1;
    };

    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [frameDuration, game, loop, paint, playing, reduced]);

  const variables = {
    "--tetris-cell": size(cellSize),
    "--tetris-gap": size(gap),
    "--tetris-cell-8": flashColor,
    "--tetris-cell-9": deadColor,
  };
  for (let index = 0; index < 7; index += 1) {
    variables[`--tetris-cell-${index + 1}`] = colors[index] ?? PALETTE[index];
  }

  return (
    <div
      {...props}
      ref={gridRef}
      role="status"
      aria-label={label}
      aria-busy={playing && !reduced}
      className={cn("aiui-tetris-grid", className)}
      style={{
        gridTemplateColumns: `repeat(${width}, var(--tetris-cell))`,
        gap: "var(--tetris-gap)",
        ...variables,
        ...style,
      }}
    >
      {Array.from({ length: width * height }).map((_, index) => (
        <span key={index} className={cn("aiui-tetris-cell", dotClassName)} />
      ))}
    </div>
  );
}

export function TetrisLoaderDemo({
  locale = "en",
  columns = 8,
  rows = 16,
  cellSize = 3,
  gap = 1,
  speed = 40,
}) {
  const copy = locale === "zh"
    ? { title: "正在构建你的应用", description: "大约需要一分钟，可以看看机器人怎么玩。" }
    : { title: "Building your app", description: "Around a minute. Feel free to watch the bot play." };

  return (
    <div className="demo-tetris">
      <div className="aiui-tetris-card">
        <TetrisLoader
          columns={columns}
          rows={rows}
          cellSize={cellSize}
          gap={gap}
          speed={speed}
          label={copy.title}
        />
        <div className="aiui-tetris-copy">
          <strong>{copy.title}</strong>
          <span>{copy.description}</span>
        </div>
      </div>
    </div>
  );
}

export default TetrisLoader;
