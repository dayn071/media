import { createSlice } from "@reduxjs/toolkit";

export interface SearchType {
    search: {
        activeTab: string;
        query: string;
        loading: boolean;
        results: any[];
        error: string | null;
    }
}
const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        loading: false,
        results: [],
        activeTab: "photos",
        error: null
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload
        },
        setLoading(state) {
            state.loading = true
            state.error = null
        },
        setResults(state, action) {
            state.results = action.payload
            state.loading = false
        },
        setActiveTab(state, action) {
            state.activeTab = action.payload
        },
        setError(state, action) {
            state.error = action.payload
            state.loading = false
        },
        clearResults(state) {
            state.results = []
        }
    }
})

export const { setQuery, setLoading, setResults, setError, setActiveTab, clearResults } = searchSlice.actions
export default searchSlice.reducer