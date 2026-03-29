



export const getShowMenuList = (item: Menu.MenuPotion[]) => {
    let temp: Menu.MenuPotion[] = JSON.parse(JSON.stringify(item));
    return temp.filter(item => { 
        item.children?.length && (item.children = getShowMenuList(item.children));
        return !item.meta?.isHide;
    })
};

export const getFlatMenuList = (item: Menu.MenuPotion[]) => { 
    let temp: Menu.MenuPotion[] = JSON.parse(JSON.stringify(item));
    let result: Menu.MenuPotion[] = [];

    const recursive = (node: Menu.MenuPotion[])=>{ 
        node.forEach(item => {
            result.push(item);
            item.children?.length && recursive(item.children);
        })
    }
    recursive(temp);
    return result;
}


export const getBreadcrumbList = (menuList: Menu.MenuPotion[], parent = [], result: { [key: string]: any } = {}) => { 
    for (const item of menuList) { 
        result[item.path] = [...parent, item];
        item.children?.length && getBreadcrumbList(item.children, result[item.path], result);
        
    }
    return result;
}