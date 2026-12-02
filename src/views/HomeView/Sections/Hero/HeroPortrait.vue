
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { faApple } from '@fortawesome/free-brands-svg-icons'

import {
  faCode,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons'

import orbitImage from '@/assets/brand/hero-orbit.svg'
import profileImage from '@/assets/images/profile.webp'

const expertise = [
  {
    id: 'ios',
    label: 'iOS Developer',
    icon: faApple,
  },
  {
    id: 'frontend',
    label: 'Front-end Developer',
    icon: faCode,
  },
  {
    id: 'generalist',
    label: 'Generalista',
    icon: faLayerGroup,
  },
] as const
</script>

<template>
  <div class="hero-portrait">
    <!-- Ambient lighting -->
    <div
      class="portrait-glow"
      aria-hidden="true"
    />

    <!-- Decorative orbit -->
    <img
      :src="orbitImage"
      alt=""
      aria-hidden="true"
      width="600"
      height="360"
      class="portrait-orbit"
    />

    <!-- Portrait -->
    <div class="portrait-frame">
      <img
        :src="profileImage"
        alt="Retrato de Milena Alcântara"
        width="1000"
        height="1000"
        fetchpriority="high"
        class="portrait-image"
      />
    </div>

    <!-- Professional expertise -->
    <ul
      class="expertise-badges"
      aria-label="Especialidades profissionais"
    >
      <li
        v-for="item in expertise"
        :key="item.id"
        :class="[
          'expertise-badge',
          `expertise-badge--${item.id}`,
        ]"
      >
        <FontAwesomeIcon
          :icon="item.icon"
          aria-hidden="true"
          class="badge-icon"
        />

        <span>{{ item.label }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.hero-portrait {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 35rem;
  aspect-ratio: 1.1;
  margin-inline: auto;
  display: grid;
  place-items: center;
}

/* Ambient lighting */

.portrait-glow {
  position: absolute;
  z-index: -2;
  inset: 5%;

  background: radial-gradient(
    ellipse at center,
    color-mix(
      in srgb,
      var(--theme-primary) 30%,
      transparent
    ),
    transparent 72%
  );

  filter: blur(24px);
  pointer-events: none;
}

/* Decorative orbit */

.portrait-orbit {
  position: absolute;
  z-index: -1;

  width: 100%;
  height: auto;

  object-fit: contain;

  filter: drop-shadow(
    0 12px 20px
    color-mix(
      in srgb,
      var(--theme-primary) 18%,
      transparent
    )
  );

  pointer-events: none;
  user-select: none;
}

/* Circular portrait */

.portrait-frame {
  position: relative;
  z-index: 1;

  width: 72%;
  aspect-ratio: 1;
  padding: 5px;

  border-radius: 50%;

  background: linear-gradient(
    145deg,
    var(--palette-lavender),
    var(--palette-violet-light),
    var(--palette-violet),
    var(--palette-white)
  );

  box-shadow:
    0 20px 50px
    color-mix(
      in srgb,
      var(--theme-primary) 25%,
      transparent
    );
}

.portrait-image {
  display: block;
  width: 100%;
  height: 100%;

  border: 3px solid var(--palette-white);
  border-radius: 50%;

  object-fit: cover;
  object-position: center;
}

/* Floating expertise badges */

.expertise-badges {
  position: absolute;
  z-index: 2;
  inset: 0;

  margin: 0;
  padding: 0;
  list-style: none;

  pointer-events: none;
}

.expertise-badge {
  position: absolute;

  display: flex;
  align-items: center;
  gap: 0.65rem;

  max-width: 10rem;
  padding: 0.8rem 1rem;

  border: 1px solid
    color-mix(
      in srgb,
      var(--theme-primary) 12%,
      transparent
    );

  border-radius: 0.85rem;

  background: var(--theme-surface);
  color: var(--theme-text);

  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.3;

  box-shadow:
    0 8px 24px
    color-mix(
      in srgb,
      var(--theme-primary) 15%,
      transparent
    );
}

.badge-icon {
  flex-shrink: 0;
  font-size: 1.4rem;
  color: var(--theme-link);
}

.expertise-badge--ios {
  top: 15%;
  left: 3%;
}

.expertise-badge--frontend {
  top: 52%;
  right: 0;
}

.expertise-badge--generalist {
  bottom: 15%;
  left: 2%;
}

/* Mobile adjustments */

@media (max-width: 639px) {
  .hero-portrait {
    aspect-ratio: 1;
  }

  .portrait-frame {
    width: 78%;
  }

  .expertise-badge {
    gap: 0.4rem;
    max-width: 7.5rem;
    padding: 0.5rem 0.65rem;
    font-size: 0.65rem;
    border-radius: 0.65rem;
  }

  .badge-icon {
    font-size: 1rem;
  }

  .expertise-badge--ios {
    top: 10%;
    left: 0;
  }

  .expertise-badge--frontend {
    top: 55%;
    right: 0;
  }

  .expertise-badge--generalist {
    bottom: 10%;
    left: 0;
  }
}
</style>
