<template>
  <div class="grid grid-cols-3 gap-4">
    <div
      class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
    >
      <p class="text-xl font-bold">30</p>
      <p class="text-sm text-neutral-500">Meilleur classement</p>
    </div>
    <div
      class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
    >
      <p class="text-xl font-bold">30/1</p>
      <p class="text-sm text-neutral-500">Classement actuel</p>
    </div>
    <div
      class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
    >
      <p class="text-xl font-bold">29</p>
      <p class="text-sm text-neutral-500">Matchs joués</p>
    </div>

    <div
      class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-row gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert col-span-3"
    >
      <div class="mr-4">
        <p class="text-md font-bold">État de forme</p>
      </div>

      <div class="flex flex-row mx-auto gap-1 font-bold text-white items-center">
        <div
          class="rounded-lg w-7 h-full aspect-square bg-red-500 flex justify-center items-center text-sm"
        >
          <span>D</span>
        </div>
        <div
          class="rounded-lg w-7 h-full aspect-square bg-green-500 flex justify-center items-center text-sm"
        >
          W
        </div>
        <div
          class="rounded-lg w-7 h-full aspect-square bg-red-500 flex justify-center items-center text-sm"
        ></div>
        <div
          class="rounded-lg w-7 h-full aspect-square bg-red-500 flex justify-center items-center text-sm"
        ></div>
        <div
          class="rounded-lg w-7 h-full aspect-square bg-red-500 flex justify-center items-center text-sm"
        ></div>
        <div
          class="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-neutral-500"
        ></div>
      </div>
    </div>
  </div>
</template>
