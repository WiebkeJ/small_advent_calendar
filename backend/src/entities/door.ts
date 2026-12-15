import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import type { Relation } from "typeorm";
import { AdventCalendar } from "./adventCalendar";


@Entity({ name: "doors", schema: "advent" })
export class Door {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => AdventCalendar, adventCalendar => adventCalendar.doors, { nullable: false })
  @JoinColumn({ name: "advent_calendar_id" })
  adventCalendar: Relation<AdventCalendar>;

  @Column({ name: "door_number", type: "integer"})
  doorNumber: number;

  @Column({ name: "position", type: "integer"})
  position: number;

  @Column({ name: "picture_url", type: "varchar", length: 255})
  pictureUrl: string;

  @CreateDateColumn({name: "created_at", type: "timestamp"})
  createdAt: Date;

  @UpdateDateColumn({name: "updated_at", type: "timestamp"})
  updatedAt: Date;

}