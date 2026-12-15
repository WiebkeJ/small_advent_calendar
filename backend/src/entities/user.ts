import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";


@Entity({ name: "users", schema: "advent" })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "first_name", type: "varchar", length: 255 })
  firstName: string;

  @Column({ name: "last_name", type: "varchar", length: 255 })
  lastName: string;

  @Column({ name: "username", type: "varchar", length: 255, unique: true })
  username: string;

  @Column({ name: "active", type: "boolean" })
  active: boolean = true;

  @CreateDateColumn({name: "created_at", type: "timestamp"})
  createdAt: Date;

  @UpdateDateColumn({name: "updated_at", type: "timestamp"})
  updatedAt: Date;

  constructor(
    firstName: string,
    lastName: string,
  ) {
    this.username = firstName + "." + lastName;
  }
}