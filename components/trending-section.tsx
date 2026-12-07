'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductCarousel, type ProductCarouselHandle } from '@/components/product-carousel';
import { ProductCarouselSkeleton } from '@/components/product/product-carousel-skeleton';
import { Button } from '@/components/ui/button';
import { BRAND } from '@/lib/constants/brand';
import { TRENDING_DISPLAY_LIMIT } from '@/lib/constants/popular-brands';
import { useFeaturedProducts } from '@/lib/hooks/useProducts';
import { useAudience } from '@/lib/audience/audience';
import { useEngagementTracking } from '@/lib/hooks/useEngagementTracking';

export function TrendingSection() {
  const carouselRef = useRef<ProductCarouselHandle>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const { data: allProducts = [], isLoading: firstLoad, isFetching } = useFeaturedProducts();
  // While an empty list is being asked for again, show the skeleton, not the
  // "no products" text.
  const isLoading = firstLoad || (allProducts.length === 0 && isFetching);
  // The remembered Dame/Herre: a man sees men's and unisex pieces here, the
  // way the app's Home feed does. The pool is fetched once for both.
  const audience = useAudience();
  const forAudience = audience
    ? allProducts.filter((p) => !p.suitableFor || p.suitableFor === 'unisex' || p.suitableFor === (audience === 'mens' ? 'male' : 'female'))
    : allProducts;
  // The fetched pool is larger than what this carousel shows -- the
  // leftover tail is reused by FeatureTabsSection so it doesn't repeat
  // products already visible here.
  const products = (forAudience.length >= 8 ? forAudience : allProducts).slice(0, TRENDING_DISPLAY_LIMIT);
  const { trackImpression } = useEngagementTracking('popular_now');

  const handleScrollState = useCallback(
    (state: { canScrollLeft: boolean; canScrollRight: boolean }) => {
      setCanLeft(state.canScrollLeft);
      setCanRight(state.canScrollRight);
    },
    [],
  );

  return (
    <section className="section-shell" aria-busy={isLoading}>
      <div className="section-container mb-8 flex items-center justify-between md:mb-10">
        <h2 className="type-heading-section">Populært nå</h2>
        <Link href="/brands" aria-label="Se alle merker" className="md:hidden">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full size-6 bg-muted border-none"
          >
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>

      <div className="section-container mb-8 hidden items-center justify-between md:mb-10 md:flex">
        <p className="type-subheading">
          Populære valg fra flere merker på {BRAND.domain}
        </p>
        <div className="flex items-center gap-4">
          <Link href="/brands" className="type-link">
            Se alle
          </Link>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Rull til venstre"
              disabled={!canLeft}
              onClick={() => carouselRef.current?.scrollLeft()}
              className="rounded-full size-7 bg-muted hover:bg-muted/80 disabled:opacity-30"
            >
              <ArrowLeft className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Rull til høyre"
              disabled={!canRight}
              onClick={() => carouselRef.current?.scrollRight()}
              className="rounded-full size-7 bg-muted hover:bg-muted/80 disabled:opacity-30"
            >
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <>
          <p className="sr-only">Laster populære produkter</p>
          <ProductCarouselSkeleton />
        </>
      ) : (
        <ProductCarousel
          ref={carouselRef}
          products={products}
          hideControls
          autoRoll
          ariaLabel="Populært nå"
          engagementSurface="popular_now"
          onProductImpression={trackImpression}
          onScrollStateChange={handleScrollState}
        />
      )}
    </section>
  );
}
