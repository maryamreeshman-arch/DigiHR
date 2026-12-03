<?php

namespace App\Http\Controllers;

use App\Models\AssetCategory;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AssetCategoryController extends Controller
{
    public function index()
    {
        $tenantId = auth()->user()->tenant_id;

        $categories = AssetCategory::where('tenant_id', $tenantId)
            ->latest()
            ->get();

        return Inertia::render('Assets/AssetCategories/Index', [
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => [
                'required',
                'string',
                'max:100',
                Rule::unique('asset_categories', 'code')
                    ->where('tenant_id', $tenantId),
            ],
        ]);

        AssetCategory::create([
            'tenant_id' => $tenantId,
            'name' => $validated['name'],
            'code' => $validated['code'],
        ]);

        return redirect()->back()
            ->with('success', 'Asset category created successfully.');
    }

    public function update(Request $request, AssetCategory $assetCategory)
    {
        $tenantId = auth()->user()->tenant_id;

        abort_unless($assetCategory->tenant_id == $tenantId, 403);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => [
                'required',
                'string',
                'max:100',
                Rule::unique('asset_categories', 'code')
                    ->where('tenant_id', $tenantId)
                    ->ignore($assetCategory->id),
            ],
        ]);

        $assetCategory->update($validated);

        return redirect()->back()
            ->with('success', 'Asset category updated successfully.');
    }

    public function destroy(AssetCategory $assetCategory)
    {
        $tenantId = auth()->user()->tenant_id;

        abort_unless($assetCategory->tenant_id == $tenantId, 403);

        $assetCategory->delete();

        return redirect()->back()
            ->with('success', 'Asset category deleted successfully.');
    }
}
