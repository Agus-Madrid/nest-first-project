import { IsNumber, IsString } from "class-validator";


export class ArticleDto {
    @IsNumber()
    id: number

    @IsString()
    title: string

    @IsString()
    content: string
}