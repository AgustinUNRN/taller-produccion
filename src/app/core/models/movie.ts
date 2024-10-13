import {Genre} from "./genre";
import {Director} from "./director";
import {MovieCondition} from "./movie-condition";
import {MovieFormat} from "./movie-format";
import {Vote} from "./vote";
import {Actor} from "./actor";

export class Movie {
  id!: string;
  title!: string;
  director!: string;
  genre!: Genre;
  releaseDate!: Date;
  price!: number; // En TypeScript no hay BigDecimal, pero puedes manejarlo como number.
  directors: Director[] = [];
  actors: Actor[] = [];
  imageUrl!: string; // URL es una clase nativa en JavaScript/TypeScript.
  movieCondition!: MovieCondition;
  format!: MovieFormat;
  votes: Vote[] = [];
  votesAvg!: number;

}
