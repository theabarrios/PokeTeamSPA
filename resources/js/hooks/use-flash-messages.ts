import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';


type Flash = { success?: string | null; error?: string | null; id?: string | null };


export function useFlashMessages() {
    const flash = usePage<{ flash?: Flash }>().props.flash;


    useEffect(() => {
        if (!flash?.id) return;


        if (flash.error) toast.error(flash.error);
        if (flash.success) toast.success(flash.success);
    }, [flash?.id]);
}