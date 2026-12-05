import Hero from "./Hero";
import BigOIntro from "./BigOIntro";
import ComplexityComparison from "./ComplexityComparison";
import ComplexityList from "./ComplexityList";
import BigOGraph from "./BigOGraph";
import DataStructureComplexity from "./DataStructureComplexity";
import DataStructureGuide from "./DataStructureGuide";
import StructuresByLanguage from "./StructuresByLanguage";
import ImplementationLab from "./ImplementationLab";
import SearchSortComplexity from "./SearchSortComplexity";
import SortingByStructure from "./SortingByStructure";
import DatabaseRelationships from "./DatabaseRelationships";
import StudyReview from "./StudyReview";

function DataStructuresChapter() {
  return <><Hero /><BigOIntro /><ComplexityComparison /><ComplexityList /><BigOGraph /><DataStructureComplexity /><DataStructureGuide /><StructuresByLanguage /><ImplementationLab /><SearchSortComplexity category="search" /><SearchSortComplexity category="sort" /><SortingByStructure /><DatabaseRelationships /><StudyReview topic="dsa" /></>;
}

export default DataStructuresChapter;
