import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('articles')
export class ArticleEntity {

    //llave primaria autoincremental
    @PrimaryGeneratedColumn()
    id: number;

    //columna con valor unico
    @Column({unique: true})
    title: string;

    @Column()
    content: string;
}