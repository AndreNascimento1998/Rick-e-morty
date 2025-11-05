import { Injectable } from "@angular/core";
import { Apollo, gql } from "apollo-angular";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import {
  CharactersResponse,
  CharacterResponse,
} from "../interfaces/character.interface";

@Injectable({
  providedIn: "root",
})
export class GraphqlService {
  constructor(private apollo: Apollo) {}

  getCharacters(
    page: number = 1,
    name?: string
  ): Observable<CharactersResponse> {
    const GET_CHARACTERS = gql`
      query GetCharacters($page: Int!, $name: String) {
        characters(page: $page, filter: { name: $name }) {
          info {
            count
            pages
            next
            prev
          }
          results {
            id
            name
            species
            image
          }
        }
      }
    `;

    return this.apollo
      .query<CharactersResponse>({
        query: GET_CHARACTERS,
        variables: {
          page,
          name,
        },
      })
      .pipe(map((result: any) => result.data));
  }

  getCharacterById(id: string): Observable<CharacterResponse> {
    const GET_CHARACTER_BY_ID = gql`
      query GetCharacterById($id: ID!) {
        character(id: $id) {
          id
          name
          status
          species
          type
          gender
          image
          location {
            name
            type
            dimension
          }
          origin {
            name
            type
            dimension
          }
          episode {
            id
            name
            episode
          }
        }
      }
    `;

    return this.apollo
      .query<CharacterResponse>({
        query: GET_CHARACTER_BY_ID,
        variables: { id },
      })
      .pipe(map((result: any) => result.data));
  }
}
