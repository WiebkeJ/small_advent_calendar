import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import type { Relation } from "typeorm";
import { Door } from "./door";


@Entity({ name: "advent_calendars", schema: "advent" })
export class AdventCalendar {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255, unique: true })
  title: string;

  @Column({ type: "text"})
  description: string;

  @OneToMany(() => Door, door => door.adventCalendar)
  doors: Relation<Door[]>;

  @CreateDateColumn({ name: "created_at", type: "timestamp" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
  updatedAt: Date;

  // @DeleteDateColumn( {name: "deleted_at", type: "timestamp", nullable: true })
  // deletedAt: Date | null = null;
}