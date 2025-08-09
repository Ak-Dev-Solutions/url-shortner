import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function RedirectPage() {
  const router = useRouter();
  const { code } = router.query;

  useEffect(() => {
    if(!code) return;

    // Call redirect API to trigger server redirect
    fetch(`/api/redirect?shortCode=${code}`)
      .then((res) => {
        if(res.redirected) {
          window.location.href = res.url;
        } else {
          res.json().then(data => alert(data.error || 'Invalid URL'));
          router.push('/');
        }
      });
  }, [code, router]);

  return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-lg">Redirecting...</p>
    </div>
  );
}
