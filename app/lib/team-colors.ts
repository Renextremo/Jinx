import type { Text } from "./catalog";

/*
 * team-colors.ts
 * --------------
 * Every team in every game mode is named after a color: Team Red, Team
 * Blue, Team Yellow... and its bars on screen are painted in that color.
 *
 * A team's color comes from its place in the room: the first pair of seats
 * is always Team Red, the second Team Blue, and so on. So the team you sit
 * in on the waiting-room screen keeps the same color in the game.
 *
 * Up to 8 teams can play (a full ranked tournament), so there are 8 colors.
 */
export type TeamColor = { id: string; name: Text; color: string };

export const TEAM_COLORS: TeamColor[] = [
  { id: "red", name: { en: "Team Red", es: "Equipo Rojo" }, color: "#ef4444" },
  { id: "blue", name: { en: "Team Blue", es: "Equipo Azul" }, color: "#3b82f6" },
  { id: "yellow", name: { en: "Team Yellow", es: "Equipo Amarillo" }, color: "#facc15" },
  { id: "green", name: { en: "Team Green", es: "Equipo Verde" }, color: "#22c55e" },
  { id: "purple", name: { en: "Team Purple", es: "Equipo Morado" }, color: "#a855f7" },
  { id: "orange", name: { en: "Team Orange", es: "Equipo Naranja" }, color: "#f97316" },
  { id: "pink", name: { en: "Team Pink", es: "Equipo Rosa" }, color: "#ec4899" },
  { id: "teal", name: { en: "Team Teal", es: "Equipo Turquesa" }, color: "#14b8a6" },
];

/* The color for the team in seat pair number `index` (0 = first pair). */
export const teamColor = (index: number) =>
  TEAM_COLORS[index % TEAM_COLORS.length];
