import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

// ----------------------------------------------------------------------

interface HandleSearchOptions {
    debounceTime?: number;
    resetPage?: boolean;
    onBeforeSearch?: (key: string, value: string, params: URLSearchParams) => void;
}

export default function useHandleSearch({
    debounceTime = 500,
    resetPage = false,
    onBeforeSearch,
}: HandleSearchOptions) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    return useDebouncedCallback((key: string, term: string) => {
        const params = new URLSearchParams(searchParams);

        if (onBeforeSearch) onBeforeSearch(key, term, params);

        if (term) params.set(key, term);
        else params.delete(key);

        if (resetPage && key !== 'page') {
            if (!!params.get('page')) params.set('page', '1');
        }

        replace(`${pathname}?${params.toString()}`);
    }, debounceTime);
}
