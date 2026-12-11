# Movie club statistics

Based on the **61 movies** in `data/movies.json`, their stored Letterboxd averages, release dates, runtimes, languages and expanded cast lists. Ratings are out of 5; picker averages give every movie equal weight. These are snapshots of the local data, not live Letterboxd ratings.

## Movie records

| Record | Movie | Value | Picker |
| --- | --- | --- | --- |
| Highest rated | Harakiri | 4.68 / 5 | Brian |
| Lowest rated | Battlefield Earth | 1.26 / 5 | Brian |
| Longest | Magnolia | 189 minutes | Brian |
| Shortest | The Muppet Christmas Carol | 86 minutes | Zack |
| Oldest | Ikiru | October 9, 1952 | Brian |
| Newest | Lost in Starlight | May 29, 2025 | Zack |

## Picker averages

| Picker | Movies | Average rating | Average runtime |
| --- | ---: | ---: | ---: |
| Nate | 9 | 4.20 | 135.4 minutes |
| Turner | 12 | 4.04 | 114.8 minutes |
| Alec | 4 | 4.02 | 133.3 minutes |
| Brian | 10 | 3.82 | 131.8 minutes |
| Jake | 11 | 3.68 | 112.9 minutes |
| Zack | 11 | 3.65 | 108.3 minutes |
| Derek | 4 | 3.59 | 130.5 minutes |

- **Highest average rating:** Nate, 4.20 / 5.
- **Lowest average rating:** Derek, 3.59 / 5.
- **Longest movies on average:** Nate, 135.4 minutes.
- **Shortest movies on average:** Zack, 108.3 minutes.

## Languages

The data lists 17 languages. Counts below are the number of movies listing each language; a multilingual movie counts once for each language, so the counts do not add up to 61.

| Language | Movies |
| --- | ---: |
| English | 48 |
| French | 10 |
| Spanish | 8 |
| Japanese | 7 |
| German | 5 |
| Chinese | 4 |
| Italian | 3 |
| Korean | 2 |
| Latin | 2 |
| Russian | 2 |
| Cantonese | 1 |
| Greek | 1 |
| Hungarian | 1 |
| Indonesian | 1 |
| Irish | 1 |
| Portuguese | 1 |
| Yoruba | 1 |

### Primarily foreign-language movies

**18 of 61 movies (29.5%)** are classified as primarily foreign-language in `data/movies.json`. The classifications incorporate your decisions for multilingual movies; single-language movies are classified according to their listed language.

| Picker | Foreign-language movies | Total picks | Share of picks |
| --- | ---: | ---: | ---: |
| Turner | 8 | 12 | 66.7% |
| Brian | 5 | 10 | 50.0% |
| Nate | 2 | 9 | 22.2% |
| Alec | 1 | 4 | 25.0% |
| Derek | 1 | 4 | 25.0% |
| Zack | 1 | 11 | 9.1% |
| Jake | 0 | 11 | 0.0% |

**Most:** Turner, with 8. **Fewest:** Jake, with 0. Turner also has the highest share of foreign-language picks, at 66.7%.

The 18 movies are:

- **Alec:** Hero.
- **Brian:** PlayTime, Cure, Ikiru, Harakiri, Still Life.
- **Derek:** Stalker.
- **Nate:** Hard Boiled, Portrait of a Lady on Fire.
- **Turner:** The Castle of Cagliostro, Cinema Paradiso, The Act of Killing, One Cut of the Dead, Climax, Mishima: A Life in Four Chapters, Delicatessen, Oldboy.
- **Zack:** Lost in Starlight.

## Most frequent actors

No actor appears in **more than three** movies in the recorded cast lists. Four actors share the lead with three appearances each:

| Actor | Movies | Appearances |
| --- | --- | ---: |
| Forest Whitaker | Ghost Dog: The Way of the Samurai; Battlefield Earth; The Color of Money | 3 |
| John Cusack | Adaptation.; Con Air; The Thin Red Line | 3 |
| Norman Gay | The Elephant Man; Barry Lyndon; The Shining | 3 |
| Tom Cruise | Tropic Thunder; The Color of Money; Magnolia | 3 |

These counts use the full recorded casts, not just the top five actors.

## More fun facts

- **Overall average rating:** 3.86 / 5.
- **Total viewing time:** 7,403 minutes, or **123 hours and 23 minutes**. The average movie is 121.4 minutes long.
- **Biggest rating swing:** Brian picked both the highest-rated and lowest-rated movies: Harakiri (4.68) and Battlefield Earth (1.26), a difference of 3.42 points.
- **Most prolific picker:** Turner, with 12 movies.
- **Most repeated directors:** David Lynch, Ken Loach and Stanley Kubrick, with two movies each.
- **Most-represented decade:** the 1990s, with 20 movies.
- **Multilingual movies:** 24 list more than one language; 25 list English as their only language.
