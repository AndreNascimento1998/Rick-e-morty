import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Character } from "../interfaces/character.interface";

@Injectable({
  providedIn: "root",
})
export class CharacterStoreService {
  private charactersSubject = new BehaviorSubject<Character[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private currentPageSubject = new BehaviorSubject<number>(1);
  private searchTermSubject = new BehaviorSubject<string>("");

  public characters$ = this.charactersSubject.asObservable();
  public loading$ = this.loadingSubject.asObservable();
  public currentPage$ = this.currentPageSubject.asObservable();
  public searchTerm$ = this.searchTermSubject.asObservable();

  constructor() {
    const savedPage = localStorage.getItem("page");
    const savedName = localStorage.getItem("name");

    if (savedPage) {
      this.currentPageSubject.next(parseInt(savedPage));
    }

    if (savedName) {
      this.searchTermSubject.next(savedName);
    }
  }

  setCharacters(characters: Character[]): void {
    this.charactersSubject.next(characters);
  }

  setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  setCurrentPage(page: number): void {
    this.currentPageSubject.next(page);
    localStorage.setItem("page", page.toString());
  }

  setSearchTerm(term: string): void {
    this.searchTermSubject.next(term);
    localStorage.setItem("name", term);
  }

  getCurrentPage(): number {
    return this.currentPageSubject.value;
  }

  getSearchTerm(): string {
    return this.searchTermSubject.value;
  }
}
